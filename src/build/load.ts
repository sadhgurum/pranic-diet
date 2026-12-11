import { glob, readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { pathToFileURL } from "node:url";
import { marked } from "marked";
import type {
  ArticleTag,
  IngredientList,
  Language,
  Recipe,
} from "../domain/types.ts";
import { ARTICLE_TAGS, LANGUAGES } from "../domain/types.ts";
import { contentAddedDates } from "./history.ts";

/** A Recipe content file, loaded. */
export interface RecipeFile {
  readonly slug: string;
  readonly recipe: Recipe;
}

/** An Article or standalone page in one Language, rendered to HTML. */
export interface ArticleFile {
  readonly slug: string;
  readonly language: Language;
  readonly title: string;
  readonly summary: string;
  readonly photo: string | undefined;
  readonly order: number;
  readonly tags: readonly ArticleTag[];
  readonly html: string;
}

export interface Content {
  readonly ingredients: IngredientList;
  readonly recipes: readonly RecipeFile[];
  readonly articles: readonly ArticleFile[];
  readonly pages: readonly ArticleFile[];
  readonly addedDates: ReadonlyMap<string, string>;
  /** File names in content/photos. */
  readonly photos: readonly string[];
}

/** A content file that cannot be read; the message says which and why. */
export class ContentError extends Error {
  override readonly name = "ContentError";
}

const isObject = (value: unknown): value is Readonly<Record<string, unknown>> =>
  typeof value === "object" && value !== null;

const isRecipe = (value: unknown): value is Recipe =>
  isObject(value) &&
  typeof value["category"] === "string" &&
  typeof value["minutes"] === "number" &&
  Array.isArray(value["ingredients"]) &&
  Array.isArray(value["tags"]) &&
  isObject(value["en"]) &&
  isObject(value["ru"]);

const isIngredientList = (value: unknown): value is IngredientList =>
  isObject(value) &&
  Object.values(value).every(
    (entry) =>
      isObject(entry) &&
      isObject(entry["name"]) &&
      Array.isArray(entry["regions"]),
  );

const importExport = async (file: string, name: string): Promise<unknown> => {
  const module: unknown = await import(pathToFileURL(file).href);
  if (!isObject(module) || !(name in module)) {
    throw new ContentError(`${file} has no "${name}" export.`);
  }
  return module[name];
};

const loadIngredients = async (dir: string): Promise<IngredientList> => {
  const file = join(dir, "ingredients.ts");
  const value = await importExport(file, "INGREDIENTS");
  if (!isIngredientList(value)) {
    throw new ContentError(`${file}: INGREDIENTS is not an Ingredient list.`);
  }
  return value;
};

const sorted = async (pattern: string, cwd: string): Promise<string[]> => {
  const files = await Array.fromAsync(glob(pattern, { cwd }));
  return files.toSorted();
};

const loadRecipes = async (dir: string): Promise<RecipeFile[]> => {
  const files = await sorted("recipes/*.ts", dir);
  return Promise.all(
    files.map(async (relative) => {
      const file = join(dir, relative);
      const value = await importExport(file, "default");
      if (!isRecipe(value)) {
        throw new ContentError(`${file}: the default export is not a Recipe.`);
      }
      return { slug: basename(relative, ".ts"), recipe: value };
    }),
  );
};

/** Splits `---` front matter of `key: value` lines from a Markdown body. */
export const parseFrontMatter = (
  text: string,
): {
  readonly fields: Readonly<Record<string, string>>;
  readonly body: string;
} => {
  const match = /^---\n(?<head>[\s\S]*?)\n---\n(?<body>[\s\S]*)$/u.exec(text);
  if (match?.groups === undefined) return { fields: {}, body: text };
  const fields = Object.fromEntries(
    (match.groups["head"] ?? "").split("\n").flatMap((line) => {
      const colon = line.indexOf(":");
      if (colon === -1) return [];
      return [[line.slice(0, colon).trim(), line.slice(colon + 1).trim()]];
    }),
  );
  return { fields, body: match.groups["body"] ?? "" };
};

const isLanguage = (value: string): value is Language =>
  LANGUAGES.some((language) => language === value);

const isArticleTag = (value: string): value is ArticleTag =>
  ARTICLE_TAGS.some((tag) => tag === value);

const loadMarkdown = async (
  dir: string,
  relative: string,
): Promise<ArticleFile> => {
  const file = join(dir, relative);
  const [slug = "", language = ""] = basename(relative, ".md").split(".");
  if (!isLanguage(language)) {
    throw new ContentError(`${file}: name it <slug>.en.md or <slug>.ru.md.`);
  }
  const { fields, body } = parseFrontMatter(await readFile(file, "utf8"));
  const title = fields["title"] ?? "";
  if (title === "") throw new ContentError(`${file} has no title.`);
  const tags = [
    ...new Set(
      (fields["tags"] ?? "")
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    ),
  ];
  if (!tags.every((tag) => isArticleTag(tag)))
    throw new ContentError(`${file} has an unknown article tag.`);
  return {
    slug,
    language,
    title,
    summary: fields["summary"] ?? "",
    photo: fields["photo"],
    order: Number(fields["order"] ?? "0"),
    tags,
    html: await marked.parse(body),
  };
};

const loadMarkdownDir = async (
  dir: string,
  folder: string,
): Promise<ArticleFile[]> => {
  const files = await sorted(`${folder}/*.md`, dir);
  return Promise.all(
    files.map(async (relative) => loadMarkdown(dir, relative)),
  );
};

/** Reads every content file under `dir`. */
export const loadContent = async (dir: string): Promise<Content> => {
  const [ingredients, recipes, articles, pages, photoPaths, addedDates] =
    await Promise.all([
      loadIngredients(dir),
      loadRecipes(dir),
      loadMarkdownDir(dir, "articles"),
      loadMarkdownDir(dir, "pages"),
      sorted("photos/*", dir),
      contentAddedDates(dir),
    ]);
  const photos = photoPaths.map((path) => path.slice("photos/".length));
  return {
    ingredients,
    recipes,
    articles,
    pages,
    photos,
    addedDates,
  };
};

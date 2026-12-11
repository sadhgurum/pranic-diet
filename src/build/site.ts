import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import {
  checkArticleLanguages,
  checkIngredientList,
  checkRecipe,
} from "../domain/checks.ts";
import { writeAssets } from "./assets.ts";
import type { Content } from "./load.ts";
import { loadContent } from "./load.ts";
import type { Site } from "./model.ts";
import { buildModel } from "./model.ts";
import type { Pages } from "./render.ts";
import { renderSite } from "./render.ts";

export interface BuildOptions {
  readonly contentDir: string;
  readonly outDir: string;
  /** URL path the site is served under, e.g. "/pranic-diet/". */
  readonly base: string;
}

/** Content breaks a rule; the message lists every problem, one per line. */
export class BuildError extends Error {
  override readonly name = "BuildError";
  readonly problems: readonly string[];

  constructor(problems: readonly string[]) {
    super(
      `The content has ${String(problems.length)} problem(s):\n${problems.map((problem) => `  - ${problem}`).join("\n")}`,
    );
    this.problems = problems;
  }
}

/** Every rule violation in the content. Empty when it can be built. */
export const checkContent = (content: Content): readonly string[] => [
  ...checkIngredientList(content.ingredients),
  ...content.recipes.flatMap(({ slug, recipe }) =>
    checkRecipe(slug, recipe, content.ingredients),
  ),
  ...checkArticleLanguages(content.articles),
  ...checkArticleLanguages(content.pages),
  ...[...content.articles, ...content.pages].flatMap(
    ({ slug, language, photo }) =>
      photo === undefined || content.photos.includes(photo)
        ? []
        : [
            `"${slug}.${language}.md" names photo "${photo}", which is not in content/photos.`,
          ],
  ),
  ...content.recipes.flatMap(({ slug, recipe }) =>
    recipe.photo === undefined || content.photos.includes(recipe.photo)
      ? []
      : [
          `Recipe "${slug}" names photo "${recipe.photo}", which is not in content/photos.`,
        ],
  ),
];

const writePages = async (outDir: string, pages: Pages): Promise<void> => {
  await Promise.all(
    [...pages].map(async ([path, text]) => {
      const file = join(outDir, path);
      await mkdir(dirname(file), { recursive: true });
      await writeFile(file, text);
    }),
  );
};

/** Loads, checks and renders the content into `outDir`. Throws BuildError on rule violations. */
export const buildSite = async (options: BuildOptions): Promise<Site> => {
  const content = await loadContent(options.contentDir);
  const problems = checkContent(content);
  if (problems.length > 0) throw new BuildError(problems);
  const site = buildModel(content, options.base);
  await rm(options.outDir, { recursive: true, force: true });
  await writePages(options.outDir, renderSite(site));
  await writeAssets(options.outDir);
  await cp(join(options.contentDir, "photos"), join(options.outDir, "photos"), {
    recursive: true,
    force: true,
  }).catch((error: unknown) => {
    if (error instanceof Error && "code" in error && error.code === "ENOENT")
      return;
    throw error;
  });
  return site;
};

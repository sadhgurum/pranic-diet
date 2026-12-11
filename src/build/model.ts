import { recipeRegions } from "../domain/regions.ts";
import { searchWords } from "../domain/search.ts";
import { STRINGS } from "../domain/strings.ts";
import { derivedTags, negativePranicIngredients } from "../domain/tags.ts";
import type {
  IngredientList,
  Language,
  Recipe,
  Region,
  Tag,
} from "../domain/types.ts";
import { CATEGORIES } from "../domain/types.ts";
import type { ArticleFile, Content } from "./load.ts";

/** A Recipe with everything the build works out about it. */
export interface RecipeEntry {
  readonly slug: string;
  readonly recipe: Recipe;
  readonly regions: readonly Region[];
  readonly tags: readonly Tag[];
  /** Ids of its Negative-pranic ingredients. */
  readonly negative: readonly string[];
}

/** Everything the pages are rendered from. */
export interface Site {
  /** URL path the site is served under, with a trailing slash. */
  readonly base: string;
  readonly ingredients: IngredientList;
  /** In navigation order: by Category, then by English title. */
  readonly recipes: readonly RecipeEntry[];
  readonly articles: readonly ArticleFile[];
  readonly pages: readonly ArticleFile[];
  readonly addedDates: Content["addedDates"];
  readonly photos: Content["photos"];
}

const toEntry = (
  slug: string,
  recipe: Recipe,
  list: IngredientList,
): RecipeEntry => ({
  slug,
  recipe,
  regions: recipeRegions(recipe, list),
  tags: [...recipe.tags, ...derivedTags(recipe, list)],
  negative: negativePranicIngredients(recipe, list),
});

/** Builds the Site model from loaded, checked content. */
export const buildModel = (content: Content, base: string): Site => ({
  base,
  ingredients: content.ingredients,
  recipes: content.recipes
    .map(({ slug, recipe }) => toEntry(slug, recipe, content.ingredients))
    .toSorted(
      (a, b) =>
        CATEGORIES.indexOf(a.recipe.category) -
          CATEGORIES.indexOf(b.recipe.category) ||
        a.recipe.en.title.localeCompare(b.recipe.en.title, "en"),
    ),
  articles: content.articles,
  pages: content.pages,
  addedDates: content.addedDates,
  photos: content.photos,
});

/** Words a Recipe can be found by in a Language. */
export const recipeSearchWords = (
  entry: RecipeEntry,
  list: IngredientList,
  language: Language,
): readonly string[] => {
  const strings = STRINGS[language];
  const text = entry.recipe[language];
  const ingredientNames = entry.recipe.ingredients.flatMap((line) =>
    [line.ingredient, ...Object.values(line.substitutes ?? {})].map(
      (id) => list[id]?.name[language] ?? "",
    ),
  );
  return [
    ...new Set(
      searchWords(
        [
          text.title,
          text.summary,
          strings.categories[entry.recipe.category],
          ...entry.tags.map((tag) => strings.tags[tag]),
          ...ingredientNames,
        ].join(" "),
      ),
    ),
  ];
};

/** The Article or page with a slug in a Language, if there is one. */
export const findArticle = (
  files: readonly ArticleFile[],
  slug: string,
  language: Language,
): ArticleFile | undefined =>
  files.find((file) => file.slug === slug && file.language === language);

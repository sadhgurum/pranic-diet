import { recipeRegions } from "./regions.ts";
import type {
  Contains,
  Ingredient,
  IngredientList,
  Language,
  Recipe,
  RecipeIngredient,
  RecipeText,
} from "./types.ts";
import { LANGUAGES, MAX_MINUTES, REGIONS } from "./types.ts";

const FORBIDDEN: ReadonlySet<Contains> = new Set(["egg", "meat"]);

const checkIngredient = (id: string, ingredient: Ingredient): string[] => {
  const problems: string[] = [];
  for (const language of LANGUAGES) {
    if (ingredient.name[language].trim() === "") {
      problems.push(`Ingredient "${id}" has no ${language} name.`);
    }
  }
  if (ingredient.regions.length === 0) {
    problems.push(`Ingredient "${id}" is not available in any Region.`);
  }
  if (ingredient.measure === "liquid" && ingredient.gramsPerCup !== undefined) {
    problems.push(
      `Ingredient "${id}" is a liquid and cannot have gramsPerCup.`,
    );
  }
  if (
    (ingredient.pieceGrams === undefined) !==
    (ingredient.pieceNames === undefined)
  ) {
    problems.push(
      `Ingredient "${id}" needs both pieceGrams and pieceNames, or neither.`,
    );
  }
  for (const value of [ingredient.gramsPerCup, ingredient.pieceGrams]) {
    if (value !== undefined && !(value > 0)) {
      problems.push(`Ingredient "${id}" has a non-positive weight.`);
    }
  }
  if (ingredient.contains?.some((item) => FORBIDDEN.has(item)) === true) {
    problems.push(
      `Ingredient "${id}" is not vegetarian (contains egg or meat).`,
    );
  }
  return problems;
};

/** Problems with the shared Ingredient list. Empty when it is valid. */
export const checkIngredientList = (list: IngredientList): readonly string[] =>
  Object.entries(list).flatMap(([id, ingredient]) =>
    checkIngredient(id, ingredient),
  );

const checkText = (
  slug: string,
  language: Language,
  text: RecipeText,
): string[] => {
  const problems: string[] = [];
  if (text.title.trim() === "")
    problems.push(`Recipe "${slug}" has no ${language} title.`);
  if (text.summary.trim() === "")
    problems.push(`Recipe "${slug}" has no ${language} summary.`);
  if (
    text.steps.length === 0 ||
    text.steps.some((step) => step.trim() === "")
  ) {
    problems.push(
      `Recipe "${slug}" needs at least one non-empty ${language} step.`,
    );
  }
  return problems;
};

const invalidSuggestion = (line: RecipeIngredient): boolean =>
  line.suggestedAmount !== undefined &&
  (!(line.suggestedAmount > 0) ||
    !Number.isFinite(line.suggestedAmount) ||
    line.amount !== undefined);

const checkLine = (
  slug: string,
  list: IngredientList,
  line: RecipeIngredient,
): string[] => {
  const problems: string[] = [];
  if (invalidSuggestion(line))
    problems.push(
      `Recipe "${slug}" has an invalid suggested quantity of "${line.ingredient}".`,
    );
  const ids = [line.ingredient, ...Object.values(line.substitutes ?? {})];
  for (const id of ids) {
    if (list[id] === undefined)
      problems.push(`Recipe "${slug}" uses unknown Ingredient "${id}".`);
  }
  if (
    line.amount !== undefined &&
    !(line.amount > 0 && Number.isFinite(line.amount))
  ) {
    problems.push(
      `Recipe "${slug}" has a non-positive quantity of "${line.ingredient}".`,
    );
  }
  for (const region of REGIONS) {
    const substitute = line.substitutes?.[region];
    if (
      substitute !== undefined &&
      list[substitute]?.regions.includes(region) === false
    ) {
      problems.push(
        `Recipe "${slug}": Substitute "${substitute}" for "${line.ingredient}" is not available in ${region}.`,
      );
    }
  }
  return problems;
};

/** Problems with one Recipe that its type cannot express. Empty when it is valid. */
export const checkRecipe = (
  slug: string,
  recipe: Recipe,
  list: IngredientList,
): readonly string[] => {
  const problems: string[] = [];
  if (
    !Number.isInteger(recipe.minutes) ||
    recipe.minutes < 1 ||
    recipe.minutes > MAX_MINUTES
  ) {
    problems.push(
      `Recipe "${slug}" takes ${String(recipe.minutes)} minutes; it must take 1 to ${String(MAX_MINUTES)}.`,
    );
  }
  if (recipe.ingredients.length === 0)
    problems.push(`Recipe "${slug}" has no Ingredients.`);
  for (const language of LANGUAGES) {
    problems.push(...checkText(slug, language, recipe[language]));
  }
  const lineProblems = recipe.ingredients.flatMap((line) =>
    checkLine(slug, list, line),
  );
  problems.push(...lineProblems);
  if (lineProblems.length === 0 && recipeRegions(recipe, list).length === 0) {
    problems.push(`Recipe "${slug}" is not easy to make in any Region.`);
  }
  return problems;
};

/** Problems with the set of Article files: each slug needs every Language. */
export const checkArticleLanguages = (
  files: readonly { readonly slug: string; readonly language: Language }[],
): readonly string[] => {
  const slugs = [...new Set(files.map((file) => file.slug))];
  return slugs.flatMap((slug) =>
    LANGUAGES.filter(
      (language) =>
        !files.some((file) => file.slug === slug && file.language === language),
    ).map((language) => `Article "${slug}" has no ${language} version.`),
  );
};

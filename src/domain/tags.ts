import type { Contains, DerivedTag, IngredientList, Recipe } from "./types.ts";

const QUICK_MINUTES = 15;
const MEDIUM_MINUTES = 30;

/** Every Ingredient id a Recipe may use, in any Region, optional lines included. */
const allIngredientIds = (recipe: Recipe): readonly string[] =>
  recipe.ingredients.flatMap((line) => [
    line.ingredient,
    ...Object.values(line.substitutes ?? {}),
  ]);

const anyContains = (
  recipe: Recipe,
  list: IngredientList,
  what: readonly Contains[],
): boolean =>
  allIngredientIds(recipe).some(
    (id) => list[id]?.contains?.some((item) => what.includes(item)) ?? false,
  );

/** The time Tags a Recipe earns from its total time. */
export const timeTags = (minutes: number): readonly DerivedTag[] => {
  if (minutes <= QUICK_MINUTES) return ["under-15-min", "under-30-min"];
  if (minutes <= MEDIUM_MINUTES) return ["under-30-min"];
  return [];
};

/** Tags worked out from a Recipe's Ingredients and time. */
export const derivedTags = (
  recipe: Recipe,
  list: IngredientList,
): readonly DerivedTag[] => {
  const tags: DerivedTag[] = [];
  if (!anyContains(recipe, list, ["dairy", "honey", "egg", "meat"])) {
    tags.push("vegan");
  }
  if (!anyContains(recipe, list, ["gluten"])) tags.push("gluten-free");
  if (!anyContains(recipe, list, ["nuts"])) tags.push("nut-free");
  tags.push(...timeTags(recipe.minutes));
  return tags;
};

/** The Negative-pranic ingredients a Recipe uses, in Recipe order, without repeats. */
export const negativePranicIngredients = (
  recipe: Recipe,
  list: IngredientList,
): readonly string[] => [
  ...new Set(
    allIngredientIds(recipe).filter((id) => list[id]?.pranic === "negative"),
  ),
];

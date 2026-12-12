import type { Contains, DerivedTag, IngredientList, Recipe } from "./types.ts";

const QUICK_MINUTES = 15;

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
export const timeTags = (minutes: number): readonly DerivedTag[] =>
  minutes <= QUICK_MINUTES ? ["under-15-min"] : [];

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

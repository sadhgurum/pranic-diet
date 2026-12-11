import type { IngredientList, RecipeIngredient } from "./types.ts";
import { BASE_SERVINGS } from "./types.ts";

/** Nutrients in 100 g of an ingredient. */
export interface Nutrients {
  readonly calories: number;
  readonly protein: number;
  readonly fat: number;
  readonly carbs: number;
  /** Weight of 1 ml for liquids, estimated from the source food portion. */
  readonly gramsPerMl?: number;
}

const IGNORED = new Set([
  "water",
  "boiling-water",
  "salt",
  "black-pepper",
  "black-peppercorns",
  "pink-pepper",
  "chilli-flakes",
  "cumin",
  "ground-cumin",
  "coriander-seeds",
  "whole-coriander-seeds",
  "mustard-seeds",
  "ground-ginger",
  "cinnamon",
  "cinnamon-stick",
  "cardamom",
  "ground-cardamom",
  "black-cardamom",
  "cloves",
  "star-anise",
  "fennel",
  "dill-seeds",
  "nutmeg",
  "fenugreek",
  "asafoetida",
  "saffron",
  "paprika",
  "oregano",
  "dried-basil",
  "herbes-de-provence",
  "khmeli-suneli",
  "bay-leaf",
  "hibiscus",
  "black-tea",
  "tulsi",
  "curry-leaves",
]);

const usableProfile = (
  ingredient: IngredientList[string] | undefined,
  profile: Nutrients | undefined,
): profile is Nutrients =>
  profile !== undefined &&
  ingredient !== undefined &&
  (ingredient.measure === "solid" || profile.gramsPerMl !== undefined);

/** Estimates one serving of the base Recipe. Missing substantial ingredients make it unavailable. */
export const nutritionPerServing = (
  lines: readonly RecipeIngredient[],
  ingredients: IngredientList,
  profiles: Readonly<Record<string, Nutrients>>,
): Nutrients | undefined => {
  const total = { calories: 0, protein: 0, fat: 0, carbs: 0 };
  let counted = false;
  for (const line of lines) {
    const amount = line.amount ?? line.suggestedAmount;
    if (
      ["hibiscus", "black-tea", "cinnamon-stick", "dried-rosehips"].includes(
        line.ingredient,
      )
    )
      continue;
    if (line.ingredient === "water" || line.ingredient === "boiling-water") {
      counted = true;
      continue;
    }
    if (IGNORED.has(line.ingredient) && (amount === undefined || amount <= 5))
      continue;
    if (amount === undefined) continue;
    const profile = profiles[line.ingredient];
    if (!usableProfile(ingredients[line.ingredient], profile)) return undefined;
    const factor = (amount * (profile.gramsPerMl ?? 1)) / 100 / BASE_SERVINGS;
    counted = true;
    total.calories += profile.calories * factor;
    total.protein += profile.protein * factor;
    total.fat += profile.fat * factor;
    total.carbs += profile.carbs * factor;
  }
  return counted ? total : undefined;
};

import type {
  IngredientList,
  Recipe,
  RecipeIngredient,
  Region,
} from "./types.ts";
import { REGIONS } from "./types.ts";

/** A visitor's Region choice; "all" means no Region filter. */
export type RegionChoice = Region | "all";

/** One Ingredient line as shown for a Region choice. */
export interface ResolvedLine {
  /** The Ingredient to use. */
  readonly ingredient: string;
  /** Set when `ingredient` is a Substitute: the Ingredient the Recipe originally uses. */
  readonly original?: string;
  /** For "all": Substitutes by Region, so the page can mention them. */
  readonly substitutes?: Readonly<Partial<Record<Region, string>>>;
  readonly line: RecipeIngredient;
}

const isAvailable = (
  list: IngredientList,
  id: string,
  region: Region,
): boolean => list[id]?.regions.includes(region) ?? false;

/** The Ingredient a line uses in a Region, or undefined if it cannot be got there. */
export const ingredientFor = (
  list: IngredientList,
  line: RecipeIngredient,
  region: Region,
): string | undefined => {
  const substitute = line.substitutes?.[region];
  if (substitute !== undefined && isAvailable(list, substitute, region)) {
    return substitute;
  }
  if (isAvailable(list, line.ingredient, region)) return line.ingredient;
  return undefined;
};

/** Whether a Recipe is easy to make in a Region (ADR-0001). Optional lines never restrict. */
export const suitsRegion = (
  recipe: Recipe,
  list: IngredientList,
  region: Region,
): boolean =>
  recipe.ingredients.every(
    (line) =>
      line.optional === true || ingredientFor(list, line, region) !== undefined,
  );

/** Every Region a Recipe suits. */
export const recipeRegions = (
  recipe: Recipe,
  list: IngredientList,
): readonly Region[] =>
  REGIONS.filter((region) => suitsRegion(recipe, list, region));

/** A Recipe's Ingredient lines with Substitutes applied for a Region choice. */
export const resolveForRegion = (
  recipe: Pick<Recipe, "ingredients">,
  list: IngredientList,
  choice: RegionChoice,
): readonly ResolvedLine[] =>
  recipe.ingredients.map((line): ResolvedLine => {
    if (choice === "all") {
      return line.substitutes === undefined
        ? { ingredient: line.ingredient, line }
        : { ingredient: line.ingredient, substitutes: line.substitutes, line };
    }
    const used = ingredientFor(list, line, choice) ?? line.ingredient;
    return used === line.ingredient
      ? { ingredient: used, line }
      : { ingredient: used, original: line.ingredient, line };
  });

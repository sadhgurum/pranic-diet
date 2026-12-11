import type { QuantityView } from "./quantity.ts";
import { viewQuantity } from "./quantity.ts";
import type { RegionChoice, ResolvedLine } from "./regions.ts";
import { resolveForRegion } from "./regions.ts";
import { STRINGS } from "./strings.ts";
import type {
  IngredientList,
  Language,
  RecipeIngredient,
  Region,
} from "./types.ts";
import { REGIONS } from "./types.ts";

/** One line of a Recipe's Ingredient list, ready to show. */
export interface LineView {
  readonly name: string;
  readonly quantity: QuantityView;
  /** Preparation note, "optional" and Substitute notes, joined. */
  readonly detail?: string;
}

export interface ViewOptions {
  readonly servings: number;
  readonly language: Language;
  readonly region: RegionChoice;
}

const nameOf = (list: IngredientList, id: string, language: Language): string =>
  list[id]?.name[language] ?? id;

const capitalize = (text: string, language: Language): string =>
  text.charAt(0).toLocaleUpperCase(language) + text.slice(1);

const substituteNotes = (
  list: IngredientList,
  substitutes: Readonly<Partial<Record<Region, string>>>,
  language: Language,
): string[] => {
  const strings = STRINGS[language];
  return REGIONS.flatMap((region) => {
    const id = substitutes[region];
    if (id === undefined) return [];
    return [
      strings.substituteIn(strings.regions[region], nameOf(list, id, language)),
    ];
  });
};

const detailOf = (
  list: IngredientList,
  resolved: ResolvedLine,
  language: Language,
): string | undefined => {
  const strings = STRINGS[language];
  const { line } = resolved;
  const parts: string[] = [];
  if (line.note !== undefined) parts.push(line.note[language]);
  if (line.optional === true) parts.push(strings.optional);
  if (resolved.original !== undefined) {
    parts.push(strings.insteadOf(nameOf(list, resolved.original, language)));
  }
  if (resolved.substitutes !== undefined) {
    parts.push(...substituteNotes(list, resolved.substitutes, language));
  }
  return parts.length === 0 ? undefined : parts.join("; ");
};

/** A Recipe's Ingredient list as shown for a number of Servings, a Language and a Region choice. */
export const lineViews = (
  lines: readonly RecipeIngredient[],
  list: IngredientList,
  options: ViewOptions,
): readonly LineView[] =>
  resolveForRegion({ ingredients: lines }, list, options.region).map(
    (resolved): LineView => {
      const { language, servings } = options;
      const ingredient = list[resolved.ingredient];
      const name = capitalize(
        nameOf(list, resolved.ingredient, language),
        language,
      );
      const quantity =
        ingredient === undefined
          ? { main: "" }
          : viewQuantity(ingredient, resolved.line.amount, {
              servings,
              language,
              ...(resolved.line.suggestedAmount === undefined
                ? {}
                : { suggestedAmount: resolved.line.suggestedAmount }),
            });
      const detail = detailOf(list, resolved, language);
      return detail === undefined
        ? { name, quantity }
        : { name, quantity, detail };
    },
  );

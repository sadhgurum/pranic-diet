import type { Ingredient, Language } from "./types.ts";
import { BASE_SERVINGS } from "./types.ts";

/** How an Ingredient's quantity is shown: the Canonical quantity and an optional Display hint. */
export interface QuantityView {
  /** E.g. "180 g", "по вкусу". */
  readonly main: string;
  /** E.g. "1½ bananas", "2 tbsp", "¾ стакана". */
  readonly hint?: string;
}

const CUP_ML = 250;
const TABLESPOON_ML = 15;
const TEASPOON_ML = 5;
const QUARTER_CUP_ML = CUP_ML / 4;

const UNITS = {
  en: { g: "g", ml: "ml", toTaste: "to taste", pinch: "a pinch" },
  ru: { g: "г", ml: "мл", toTaste: "по вкусу", pinch: "щепотка" },
} as const;

const SPOONS = {
  en: { tablespoon: "tbsp", teaspoon: "tsp" },
  ru: { tablespoon: "ст. л.", teaspoon: "ч. л." },
} as const;

const CUP_NAMES = {
  en: { one: "cup", other: "cups" },
  ru: { one: "стакан", few: "стакана", many: "стаканов", other: "стакана" },
} as const;

const FRACTIONS: Readonly<Record<number, string>> = {
  0.25: "¼",
  0.5: "½",
  0.75: "¾",
};

/** Scales a Canonical quantity written for 2 Servings to `servings`. */
export const scaleAmount = (amount: number, servings: number): number =>
  (amount * servings) / BASE_SERVINGS;

/** Rounds to the nearest quarter. */
export const roundToQuarter = (value: number): number =>
  Math.round(value * 4) / 4;

/** Formats a quarter-rounded number with fraction glyphs: 1.5 → "1½". */
export const formatFraction = (value: number): string => {
  const whole = Math.floor(value);
  const glyph = FRACTIONS[value - whole] ?? "";
  if (whole === 0) return glyph === "" ? "0" : glyph;
  return `${String(whole)}${glyph}`;
};

/** Rounds a gram or millilitre amount to a precision a cook can use. */
export const roundCanonical = (value: number): number => {
  if (value < 1) return Math.round(value * 10) / 10;
  if (value < 10) return Math.round(value * 2) / 2;
  if (value < 100) return Math.round(value);
  return Math.round(value / 5) * 5;
};

const formatNumber = (value: number, language: Language): string =>
  new Intl.NumberFormat(language, { maximumFractionDigits: 1 }).format(value);

/** Picks the plural form of a word for a count in a Language. */
export const pluralize = (
  forms: Readonly<Partial<Record<Intl.LDMLPluralRule, string>>> & {
    readonly other: string;
  },
  count: number,
  language: Language,
): string => {
  if (language === "en" && count <= 1) return forms.one ?? forms.other;
  const rule = new Intl.PluralRules(language).select(count);
  return forms[rule] ?? forms.other;
};

const pieceHint = (
  ingredient: Ingredient,
  grams: number,
  language: Language,
): string | undefined => {
  if (ingredient.pieceGrams === undefined) return undefined;
  if (ingredient.pieceNames === undefined) return undefined;
  const pieces = roundToQuarter(grams / ingredient.pieceGrams);
  if (pieces === 0) return undefined;
  const name = pluralize(ingredient.pieceNames[language], pieces, language);
  return `${formatFraction(pieces)} ${name}`;
};

const volumeOf = (
  ingredient: Ingredient,
  amount: number,
): number | undefined => {
  if (ingredient.measure === "liquid") return amount;
  if (ingredient.gramsPerCup === undefined) return undefined;
  return (amount / ingredient.gramsPerCup) * CUP_ML;
};

const volumeHint = (millilitres: number, language: Language): string => {
  if (millilitres >= QUARTER_CUP_ML) {
    const cups = roundToQuarter(millilitres / CUP_ML);
    return `${formatFraction(cups)} ${pluralize(CUP_NAMES[language], cups, language)}`;
  }
  if (millilitres >= TABLESPOON_ML) {
    const tablespoons = roundToQuarter(millilitres / TABLESPOON_ML);
    return `${formatFraction(tablespoons)} ${SPOONS[language].tablespoon}`;
  }
  const teaspoons = roundToQuarter(millilitres / TEASPOON_ML);
  if (teaspoons === 0) return UNITS[language].pinch;
  return `${formatFraction(teaspoons)} ${SPOONS[language].teaspoon}`;
};

/** The Display hint for an amount of an Ingredient, if one helps. */
export const displayHint = (
  ingredient: Ingredient,
  amount: number,
  language: Language,
): string | undefined => {
  const pieces = pieceHint(ingredient, amount, language);
  if (pieces !== undefined) return pieces;
  const millilitres = volumeOf(ingredient, amount);
  if (millilitres === undefined) return undefined;
  return volumeHint(millilitres, language);
};

/** Shows an Ingredient's Canonical quantity, scaled to `servings`, with its Display hint. */
export const viewQuantity = (
  ingredient: Ingredient,
  amount: number | undefined,
  {
    servings,
    language,
    suggestedAmount,
  }: {
    readonly servings: number;
    readonly language: Language;
    readonly suggestedAmount?: number;
  },
): QuantityView => {
  const units = UNITS[language];
  if (amount === undefined) {
    if (suggestedAmount === undefined) return { main: units.toTaste };
    const suggested = viewQuantity(ingredient, suggestedAmount, {
      servings,
      language,
    });
    const about = language === "en" ? "about" : "примерно";
    return {
      main: units.toTaste,
      hint: `${about} ${suggested.main}${suggested.hint === undefined ? "" : `, ${suggested.hint}`}`,
    };
  }
  const scaled = roundCanonical(scaleAmount(amount, servings));
  const unit = ingredient.measure === "liquid" ? units.ml : units.g;
  const main = `${formatNumber(scaled, language)} ${unit}`;
  const hint = displayHint(ingredient, scaled, language);
  return hint === undefined ? { main } : { main, hint };
};

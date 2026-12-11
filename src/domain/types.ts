/** The Languages the whole site is published in. */
export const LANGUAGES = ["en", "ru"] as const;
export type Language = (typeof LANGUAGES)[number];

/** Regions whose ordinary shops decide which Ingredients are easy to get. */
export const REGIONS = ["india", "europe", "russia"] as const;
export type Region = (typeof REGIONS)[number];

/** The one kind of dish a Recipe is. Order is the site's navigation order. */
export const CATEGORIES = [
  "breakfast",
  "main",
  "soup",
  "salad",
  "side",
  "sauce",
  "snack",
  "dessert",
  "drink",
] as const;
export type Category = (typeof CATEGORIES)[number];

/** Tags an author sets by hand on a Recipe. */
export const AUTHORED_TAGS = [
  "raw",
  "no-cook",
  "sprouts",
  "one-pot",
  "make-ahead",
] as const;
export type AuthoredTag = (typeof AUTHORED_TAGS)[number];

/** Tags worked out from a Recipe's Ingredients and time, never set by hand. */
export const DERIVED_TAGS = [
  "vegan",
  "gluten-free",
  "nut-free",
  "under-15-min",
  "under-30-min",
] as const;
export type DerivedTag = (typeof DERIVED_TAGS)[number];

export type Tag = AuthoredTag | DerivedTag;

export const ARTICLE_TAGS = [
  "pranic-food",
  "nutrition",
  "digestion",
  "cooking",
  "ingredients",
  "hydration",
] as const;
export type ArticleTag = (typeof ARTICLE_TAGS)[number];

/** Classification from the Pranic food list. */
export type PranicClass = "pranic" | "neutral" | "negative";

/** Allergens and animal products an Ingredient may contain. */
export type Contains = "dairy" | "honey" | "gluten" | "nuts" | "egg" | "meat";

/** One text per Language. */
export type Localized<T = string> = Readonly<Record<Language, T>>;

/** Plural forms of a countable Ingredient's piece name. */
export interface PieceNames {
  readonly en: { readonly one: string; readonly other: string };
  readonly ru: {
    readonly one: string;
    readonly few: string;
    readonly many: string;
    readonly other: string;
  };
}

/** An entry in the single shared list of foods. */
export interface Ingredient {
  /** Name as it appears in an Ingredient list, per Language. */
  readonly name: Localized;
  /** Regions where an ordinary supermarket sells it all year. */
  readonly regions: readonly Region[];
  readonly pranic: PranicClass;
  /** Whether Canonical quantities are grams (solid) or millilitres (liquid). */
  readonly measure: "solid" | "liquid";
  /** Grams in one 250 ml cup, for loose solids (flour, grains, seeds). */
  readonly gramsPerCup?: number;
  /** Weight of one piece in grams, for countable solids (banana, lemon). */
  readonly pieceGrams?: number;
  readonly pieceNames?: PieceNames;
  readonly contains?: readonly Contains[];
}

/** One line of a Recipe's Ingredient list. */
export interface RecipeIngredient<Id extends string = string> {
  readonly ingredient: Id;
  /** Canonical quantity for 2 Servings, in grams or millilitres. Omitted means "to taste". */
  readonly amount?: number;
  /** Suggested quantity for an Ingredient used to taste, for 2 Servings. */
  readonly suggestedAmount?: number;
  /** Ingredient to use instead in a Region where this one is hard to get. */
  readonly substitutes?: Readonly<Partial<Record<Region, Id>>>;
  readonly optional?: boolean;
  /** Short preparation note, e.g. "grated". */
  readonly note?: Localized;
}

/** The Language-specific part of a Recipe. */
export interface RecipeText {
  readonly title: string;
  /** One or two sentences shown on cards and at the top of the page. */
  readonly summary: string;
  readonly steps: readonly string[];
  readonly tips?: readonly string[];
  readonly variations?: readonly string[];
}

/** An easy, fast, vegetarian dish, as written in a content file. */
export interface Recipe<Id extends string = string> {
  readonly category: Category;
  readonly tags: readonly AuthoredTag[];
  /** Total time in minutes, resting time excluded. */
  readonly minutes: number;
  /** File name of a photo in content/photos, if the Recipe has one. */
  readonly photo?: string;
  readonly ingredients: readonly RecipeIngredient<Id>[];
  readonly en: RecipeText;
  readonly ru: RecipeText;
}

/** The shared Ingredient list, keyed by Ingredient id. */
export type IngredientList = Readonly<Record<string, Ingredient>>;

/** Number of Servings every Canonical quantity is written for. */
export const BASE_SERVINGS = 2;
export const MIN_SERVINGS = 1;
export const MAX_SERVINGS = 20;
export const MAX_MINUTES = 60;

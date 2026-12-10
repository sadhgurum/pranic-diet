import type { IngredientList, Recipe } from "./types.ts";

/** A small Ingredient list shared by the domain tests. */
export const LIST: IngredientList = {
  banana: {
    name: { en: "banana", ru: "банан" },
    regions: ["india", "europe", "russia"],
    pranic: "pranic",
    measure: "solid",
    pieceGrams: 120,
    pieceNames: {
      en: { one: "banana", other: "bananas" },
      ru: { one: "банан", few: "банана", many: "бананов", other: "банана" },
    },
  },
  oats: {
    name: { en: "rolled oats", ru: "овсяные хлопья" },
    regions: ["europe", "russia"],
    pranic: "pranic",
    measure: "solid",
    gramsPerCup: 90,
    contains: ["gluten"],
  },
  poha: {
    name: { en: "poha", ru: "поха" },
    regions: ["india"],
    pranic: "pranic",
    measure: "solid",
    gramsPerCup: 100,
  },
  milk: {
    name: { en: "milk", ru: "молоко" },
    regions: ["india", "europe", "russia"],
    pranic: "neutral",
    measure: "liquid",
    contains: ["dairy"],
  },
  salt: {
    name: { en: "salt", ru: "соль" },
    regions: ["india", "europe", "russia"],
    pranic: "neutral",
    measure: "solid",
    gramsPerCup: 300,
  },
  garlic: {
    name: { en: "garlic", ru: "чеснок" },
    regions: ["india", "europe", "russia"],
    pranic: "negative",
    measure: "solid",
  },
  curryLeaves: {
    name: { en: "curry leaves", ru: "листья карри" },
    regions: ["india"],
    pranic: "pranic",
    measure: "solid",
  },
  almonds: {
    name: { en: "almonds", ru: "миндаль" },
    regions: ["india", "europe", "russia"],
    pranic: "pranic",
    measure: "solid",
    contains: ["nuts"],
  },
};

const TEXT = {
  title: "Porridge",
  summary: "Warm and quick.",
  steps: ["Cook."],
};

/** A valid Recipe built from LIST, with any field overridden. */
export const recipe = (overrides: Partial<Recipe> = {}): Recipe => ({
  category: "breakfast",
  tags: [],
  minutes: 10,
  ingredients: [
    { ingredient: "oats", amount: 90, substitutes: { india: "poha" } },
    { ingredient: "milk", amount: 400 },
    { ingredient: "banana", amount: 120 },
  ],
  en: TEXT,
  ru: { title: "Каша", summary: "Тёплая и быстрая.", steps: ["Сварите."] },
  ...overrides,
});

import type { Ingredient } from "../../../src/domain/types.ts";

export const INGREDIENTS = {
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
  water: {
    name: { en: "water", ru: "вода" },
    regions: ["india", "europe", "russia"],
    pranic: "pranic",
    measure: "liquid",
  },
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
  bread: {
    name: { en: "bread", ru: "хлеб" },
    regions: ["india", "europe", "russia"],
    pranic: "neutral",
    measure: "solid",
    contains: ["gluten"],
  },
  garlic: {
    name: { en: "garlic", ru: "чеснок" },
    regions: ["india", "europe", "russia"],
    pranic: "negative",
    measure: "solid",
  },
} as const satisfies Record<string, Ingredient>;

export type IngredientId = keyof typeof INGREDIENTS;

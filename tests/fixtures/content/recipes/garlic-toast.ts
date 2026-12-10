import type { IngredientId } from "../ingredients.ts";
import type { Recipe } from "../../../../src/domain/types.ts";

export default {
  category: "snack",
  tags: [],
  minutes: 20,
  ingredients: [
    { ingredient: "bread", amount: 100 },
    { ingredient: "garlic", amount: 5 },
  ],
  en: {
    title: "Garlic toast",
    summary: "Crisp toast with garlic.",
    steps: ["Toast the bread.", "Rub it with garlic."],
  },
  ru: {
    title: "Гренки с чесноком",
    summary: "Хрустящие гренки.",
    steps: ["Подсушите хлеб.", "Натрите чесноком."],
  },
} satisfies Recipe<IngredientId>;

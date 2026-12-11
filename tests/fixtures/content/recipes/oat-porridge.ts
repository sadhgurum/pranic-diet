import type { IngredientId } from "../ingredients.ts";
import type { Recipe } from "../../../../src/domain/types.ts";

export default {
  category: "breakfast",
  tags: ["one-pot"],
  minutes: 10,
  ingredients: [
    { ingredient: "oats", amount: 90, substitutes: { india: "poha" } },
    { ingredient: "water", amount: 400 },
    { ingredient: "banana", amount: 120 },
  ],
  en: {
    title: "Banana porridge",
    summary: "A warm bowl in ten minutes.",
    steps: ["Boil the water.", "Stir in the oats and banana."],
    variations: ["Mash the banana & stir it through the oats."],
  },
  ru: {
    title: "Каша с бананом",
    summary: "Тёплая каша за десять минут.",
    steps: ["Вскипятите воду.", "Добавьте хлопья и банан."],
    variations: ["Разомните банан и смешайте с хлопьями."],
  },
} satisfies Recipe<IngredientId>;

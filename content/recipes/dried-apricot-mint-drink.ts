import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "dried-apricot-mint-drink.jpg",
  category: "drink",
  tags: ["one-pot"],
  minutes: 15,
  ingredients: [
    {
      ingredient: "dried-apricots",
      amount: 75,
      note: { en: "soft", ru: "мягкая" },
    },
    { ingredient: "boiling-water", amount: 500 },
    { ingredient: "mint", amount: 5 },
    { ingredient: "honey", amount: 13 },
  ],
  en: {
    title: "Dried apricot and mint drink",
    summary:
      "A naturally sweet apricot compote-style drink with fresh mint. Lovely warm or cold.",
    steps: [
      "Put the dried apricots in a pan with the boiling water and simmer for 10 minutes.",
      "Add the mint, cover and leave to infuse for a few minutes.",
      "Once warm rather than hot, stir in the honey.",
    ],
    tips: ["A pinch of dried mint works instead of fresh."],
  },
  ru: {
    title: "Напиток из кураги с мятой",
    summary:
      "Сладкий от природы напиток из кураги, вроде компота, со свежей мятой. Хорош и теплым, и холодным.",
    steps: [
      "Залейте курагу кипятком и варите 10 минут.",
      "Добавьте мяту, накройте и дайте настояться несколько минут.",
      "Когда напиток станет теплым, добавьте мед.",
    ],
    tips: ["Вместо свежей мяты подойдет щепотка сушеной."],
  },
} satisfies Recipe<IngredientId>;

import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "mint-lemon-honey-drink.jpg",
  category: "drink",
  tags: [],
  minutes: 10,
  ingredients: [
    {
      ingredient: "water",
      amount: 500,
    },
    {
      ingredient: "mint",
      amount: 1,
    },
    {
      ingredient: "lemon-juice",
      amount: 22,
    },
    {
      ingredient: "honey",
      amount: 42,
    },
  ],
  en: {
    title: "Warm Mint, Lemon and Honey",
    summary: "A warm mint infusion with fresh lemon juice and honey.",
    steps: [
      "Bring the water to the boil and take it off the heat. Lightly crush the mint leaves between your fingers, drop them into the water and leave for a few minutes.",
      "When the infusion is comfortably warm, stir in the lemon juice and honey. Strain if you like and pour into cups.",
    ],
    variations: [
      "For a milder cup, start with half the lemon juice and honey, then taste.",
    ],
  },
  ru: {
    title: "Теплый напиток с мятой, лимоном и медом",
    summary: "Теплый мятный настой со свежим лимонным соком и медом.",
    steps: [
      "Доведите воду до кипения и снимите с огня. Слегка разомните листья мяты пальцами, положите в воду и дайте настояться несколько минут.",
      "Когда настой немного остынет, добавьте лимонный сок и мед. По желанию процедите и разлейте по чашкам.",
    ],
    variations: [
      "Для более мягкого вкуса начните с половины указанного количества лимонного сока и меда.",
    ],
  },
} satisfies Recipe<IngredientId>;

import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "drink",
  tags: ["no-cook"],
  minutes: 15,
  photo: "basil.jpg",
  ingredients: [
    { ingredient: "basil", amount: 10 },
    { ingredient: "boiling-water", amount: 500 },
    { ingredient: "lemon", amount: 15, note: { en: "sliced", ru: "дольками" } },
    { ingredient: "honey", suggestedAmount: 15 },
  ],
  en: {
    title: "Basil and lemon drink",
    summary:
      "A fragrant basil infusion with lemon and honey. Good hot in winter and chilled in summer.",
    steps: [
      "Put the basil in a jug and pour over the boiling water. Leave for 15 minutes.",
      "Strain, then add the lemon.",
      "Once warm rather than hot, stir in honey to taste. Serve warm or chilled.",
    ],
    tips: ["Sugar can replace the honey; add it while the drink is still hot."],
  },
  ru: {
    title: "Напиток из базилика",
    summary:
      "Ароматный настой базилика с лимоном и медом. Зимой хорош горячим, летом холодным.",
    steps: [
      "Положите базилик в кувшин и залейте кипятком. Настаивайте 15 минут.",
      "Процедите и добавьте лимон.",
      "Когда напиток станет теплым, добавьте мед по вкусу. Подавайте теплым или охлажденным.",
    ],
    tips: ["Мед можно заменить сахаром, его добавляйте в горячий напиток."],
  },
} satisfies Recipe<IngredientId>;

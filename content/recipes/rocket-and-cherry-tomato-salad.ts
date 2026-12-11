import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "salad",
  tags: ["raw", "no-cook"],
  minutes: 10,
  photo: "salat-tomato.avif",
  ingredients: [
    { ingredient: "olive-oil", amount: 24, optional: true },
    { ingredient: "lemon-juice", amount: 24 },
    { ingredient: "pomegranate-molasses", amount: 12 },
    { ingredient: "herbes-de-provence", amount: 0.6 },
    { ingredient: "black-pepper", amount: 0.2 },
    { ingredient: "rocket-leaves", amount: 40 },
    {
      ingredient: "cherry-tomatoes",
      amount: 320,
      note: { en: "halved", ru: "половинками" },
    },
    {
      ingredient: "sun-dried-tomatoes",
      amount: 20,
      optional: true,
      note: { en: "chopped", ru: "нарезанные" },
    },
    { ingredient: "pine-nuts", amount: 24 },
  ],
  en: {
    title: "Rocket and cherry tomato salad",
    summary:
      "Peppery rocket and sweet cherry tomatoes with pine nuts and a tangy pomegranate dressing. Ready in ten minutes.",
    steps: [
      "Whisk the oil, if using, with the lemon juice, pomegranate molasses, herbs and pepper.",
      "Put the rocket, cherry tomatoes and sun-dried tomatoes, if using, in a bowl.",
      "Pour over the dressing, toss and scatter with the pine nuts.",
    ],
    tips: [
      "No pine nuts? Use cashews.",
      "Rosehip syrup works instead of pomegranate molasses.",
    ],
    variations: ["Add some mozzarella or suluguni if you like."],
  },
  ru: {
    title: "Салат с рукколой и черри",
    summary:
      "Пряная руккола и сладкие черри с кедровыми орехами под кисло-сладким гранатовым соусом. Готово за десять минут.",
    steps: [
      "Смешайте масло, если используете, с лимонным соком, гранатовым соусом, травами и перцем.",
      "Сложите в миску рукколу, черри и вяленые помидоры, если используете.",
      "Полейте соусом, перемешайте и посыпьте кедровыми орехами.",
    ],
    tips: [
      "Если нет кедровых орехов, возьмите кешью.",
      "Вместо гранатового соуса подойдет соус из шиповника.",
    ],
    variations: ["Можно добавить моцареллу или сулугуни."],
  },
} satisfies Recipe<IngredientId>;

import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "lemon-rice.jpg",
  category: "main",
  tags: [],
  minutes: 25,
  ingredients: [
    {
      ingredient: "basmati-rice",
      amount: 140,
    },
    {
      ingredient: "water",
      amount: 260,
    },
    {
      ingredient: "sunflower-oil",
      amount: 12,
    },
    {
      ingredient: "mustard-seeds",
      amount: 2,
    },
    {
      ingredient: "curry-leaves",
      amount: 1,
      optional: true,
    },
    {
      ingredient: "turmeric",
      amount: 0.6,
    },
    {
      ingredient: "lemon-juice",
      amount: 25,
    },
    {
      ingredient: "peanuts",
      amount: 25,
      optional: true,
    },
    {
      ingredient: "salt",
      suggestedAmount: 2,
    },
  ],
  en: {
    title: "Lemon Rice",
    summary:
      "Golden grains of rice with lemon, mustard seeds and crisp peanuts.",
    steps: [
      "Rinse the rice, then bring it to the boil in the measured water. Cover and cook over low heat until tender and the water is absorbed, about 12 to 15 minutes. Leave covered for 5 minutes, then fluff with a fork.",
      "Heat the oil in a wide pan. If using peanuts, fry them until golden and transfer to a plate. Add the mustard seeds and let them pop. Add the curry leaves, if using, and stir in the turmeric.",
      "Fold in the rice and salt. Take off the heat, stir in the lemon juice and scatter the peanuts over the top.",
    ],
  },
  ru: {
    title: "Лимонный рис",
    summary:
      "Золотистый рассыпчатый рис с лимонным соком, зернами горчицы и хрустящим арахисом.",
    steps: [
      "Промойте рис, залейте отмеренной водой и доведите до кипения. Варите под крышкой на слабом огне 12–15 минут до мягкости. Когда рис впитает воду, выключите огонь, оставьте под крышкой еще на 5 минут и разрыхлите вилкой.",
      "Разогрейте масло в широкой сковороде. Если используете арахис, обжарьте его до золотистого цвета и переложите на тарелку. Добавьте зерна горчицы и дождитесь, когда они начнут потрескивать. По желанию добавьте листья карри, затем вмешайте куркуму.",
      "Добавьте рис и соль, аккуратно перемешайте и снимите с огня. Влейте лимонный сок и посыпьте арахисом.",
    ],
  },
} satisfies Recipe<IngredientId>;

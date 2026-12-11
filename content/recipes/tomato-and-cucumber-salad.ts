import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "tomato-and-cucumber-salad.jpg",
  category: "salad",
  tags: ["raw", "no-cook"],
  minutes: 10,
  ingredients: [
    {
      ingredient: "tomato",
      amount: 200,
    },
    {
      ingredient: "cucumber",
      amount: 180,
    },
    {
      ingredient: "lemon-juice",
      amount: 15,
    },
    {
      ingredient: "olive-oil",
      amount: 12,
    },
    {
      ingredient: "coriander",
      amount: 4,
    },
    {
      ingredient: "salt",
      suggestedAmount: 2,
    },
    {
      ingredient: "black-pepper",
      suggestedAmount: 0.3,
    },
  ],
  en: {
    title: "Tomato and Cucumber Salad",
    summary:
      "Juicy tomatoes and crisp cucumber with lemon, olive oil and fresh coriander.",
    steps: [
      "Cut the tomatoes and cucumber into bite-sized pieces and chop the coriander.",
      "Whisk the lemon juice and oil with a little salt and pepper. Toss with the vegetables and coriander just before serving.",
    ],
  },
  ru: {
    title: "Салат из помидоров и огурцов",
    summary:
      "Сочные помидоры и хрустящие огурцы с лимонным соком, оливковым маслом и свежей кинзой.",
    steps: [
      "Нарежьте помидоры и огурцы небольшими кусочками, порубите кинзу.",
      "Смешайте лимонный сок и масло, добавьте немного соли и перца. Перед подачей перемешайте овощи и кинзу с заправкой.",
    ],
  },
} satisfies Recipe<IngredientId>;

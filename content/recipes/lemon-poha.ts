import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "lemon-poha.jpg",
  category: "main",
  tags: [],
  minutes: 15,
  ingredients: [
    {
      ingredient: "poha",
      amount: 40,
    },
    {
      ingredient: "lemon-juice",
      amount: 15,
    },
    {
      ingredient: "peanuts",
      amount: 20,
      note: {
        en: "roasted and salted",
        ru: "жареный, соленый",
      },
    },
    {
      ingredient: "coriander",
      amount: 5,
    },
    {
      ingredient: "salt",
      suggestedAmount: 0.5,
    },
    {
      ingredient: "black-pepper",
      suggestedAmount: 0.3,
    },
  ],
  en: {
    title: "Lemon Poha",
    summary:
      "Soft flattened rice with fresh lemon, coriander and crunchy peanuts.",
    steps: [
      "Prepare the poha according to the packet instructions and drain well.",
      "Gently toss the poha with the lemon juice, chopped coriander and black pepper. Fold in the peanuts just before serving, then taste and add salt if needed.",
    ],
    variations: [
      "For a warm version, pop mustard seeds in a little hot oil. Add a pinch of turmeric and a few curry leaves, then fold in the poha and warm it through. Add the lemon, coriander and peanuts off the heat.",
    ],
  },
  ru: {
    title: "Лимонная поха",
    summary:
      "Мягкие рисовые хлопья с лимонным соком, свежей кинзой и хрустящим арахисом.",
    steps: [
      "Приготовьте поху по инструкции на упаковке и дайте воде стечь.",
      "Аккуратно перемешайте поху с лимонным соком, рубленой кинзой и черным перцем. Перед подачей добавьте арахис, попробуйте и при необходимости посолите.",
    ],
    variations: [
      "Для теплой подачи прогрейте зерна горчицы в небольшом количестве масла до потрескивания. Добавьте щепотку куркумы и несколько листьев карри, затем вмешайте поху и прогрейте. Снимите с огня и добавьте лимонный сок, кинзу и арахис.",
    ],
  },
} satisfies Recipe<IngredientId>;

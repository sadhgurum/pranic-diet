import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "drink",
  tags: ["no-cook"],
  minutes: 15,
  photo: "royal.avif",
  ingredients: [
    { ingredient: "boiling-water", amount: 500 },
    { ingredient: "saffron", amount: 0.1 },
    {
      ingredient: "cardamom",
      amount: 1,
      note: { en: "lightly crushed", ru: "слегка раздавленный" },
    },
    {
      ingredient: "cinnamon-stick",
      amount: 3,
      note: { en: "Ceylon", ru: "цейлонская" },
    },
  ],
  en: {
    title: "Royal saffron tea",
    summary:
      "A golden infusion of saffron, cardamom and cinnamon, with no tea leaves at all. Try it at least once.",
    steps: [
      "Put the saffron, cardamom and cinnamon in a teapot or jug.",
      "Pour over the boiling water, cover and leave for 10 minutes.",
      "Take out the cinnamon and serve.",
    ],
    tips: ["One look at the ingredients and their price explains the name."],
  },
  ru: {
    title: "Королевский чай",
    summary:
      "Золотистый настой шафрана, кардамона и корицы, совсем без чайного листа. Попробуйте хотя бы раз.",
    steps: [
      "Положите шафран, кардамон и корицу в заварочный чайник или кувшин.",
      "Залейте кипятком, накройте и оставьте на 10 минут.",
      "Выньте корицу и подавайте.",
    ],
    tips: [
      "Почему чай так называется, станет понятно, если прочитать состав и прикинуть его стоимость.",
    ],
  },
} satisfies Recipe<IngredientId>;

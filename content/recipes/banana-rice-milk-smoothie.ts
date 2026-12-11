import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "banana-rice-milk-smoothie.jpg",
  category: "breakfast",
  tags: ["no-cook"],
  minutes: 5,
  ingredients: [
    {
      ingredient: "banana",
      amount: 360,
    },
    {
      ingredient: "rice-milk",
      amount: 210,
      substitutes: {
        india: "oat-milk",
      },
    },
    {
      ingredient: "jaggery",
      amount: 10,
      optional: true,
      substitutes: {
        europe: "cane-sugar",
        russia: "cane-sugar",
      },
    },
    {
      ingredient: "ground-cardamom",
      amount: 0.2,
    },
  ],
  en: {
    title: "Banana Smoothie with Rice Milk",
    summary:
      "A thick banana smoothie with a hint of cardamom and a little jaggery if the fruit needs it.",
    steps: [
      "Peel the bananas and break them into pieces. Blend with most of the rice milk and the cardamom until smooth.",
      "Pour in the remaining rice milk to adjust the thickness. Taste and blend in a little jaggery if you like. Serve straight away.",
    ],
    variations: ["Oat milk works here too."],
  },
  ru: {
    title: "Банановый смузи на рисовом молоке",
    summary:
      "Густой смузи из спелых бананов со щепоткой кардамона. Если хочется слаще, добавьте немного джаггери.",
    steps: [
      "Очистите бананы и разломите их на кусочки. Взбейте с большей частью рисового молока и кардамоном до однородности.",
      "Добавьте оставшееся молоко до нужной густоты. Попробуйте и, по желанию, взбейте с небольшим количеством джаггери. Сразу подавайте.",
    ],
    variations: ["Подойдет и овсяное молоко."],
  },
} satisfies Recipe<IngredientId>;

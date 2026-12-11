import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "sweet-poha.jpg",
  category: "snack",
  tags: [],
  minutes: 15,
  ingredients: [
    {
      ingredient: "poha",
      amount: 40,
    },
    {
      ingredient: "jaggery",
      amount: 20,
      substitutes: {
        europe: "cane-sugar",
        russia: "cane-sugar",
      },
    },
    {
      ingredient: "boiling-water",
      amount: 20,
    },
    {
      ingredient: "fresh-coconut",
      amount: 20,
      substitutes: {
        europe: "desiccated-coconut",
        russia: "desiccated-coconut",
      },
    },
    {
      ingredient: "ground-cardamom",
      amount: 0.3,
    },
  ],
  en: {
    title: "Sweet Poha with Coconut",
    summary:
      "Soft rice flakes with grated coconut, jaggery and a hint of cardamom.",
    steps: [
      "Prepare the poha according to the packet instructions and drain well.",
      "Stir the jaggery or cane sugar into the hot water until dissolved. Fold the syrup into the poha with the coconut and cardamom.",
    ],
    variations: [
      "For a little crunch, toast chopped cashews in a drop of oil. Add a few raisins, warm them briefly and fold both into the poha.",
    ],
  },
  ru: {
    title: "Сладкая поха с кокосом",
    summary:
      "Мягкие рисовые хлопья с тертым кокосом, джаггери и щепоткой кардамона.",
    steps: [
      "Приготовьте поху по инструкции на упаковке и дайте воде стечь.",
      "Растворите джаггери или тростниковый сахар в горячей воде. Добавьте сироп, кокос и кардамон к хлопьям и аккуратно перемешайте.",
    ],
    variations: [
      "Подрумяньте кусочки кешью в капле масла. Добавьте немного изюма, слегка прогрейте его вместе с кешью и смешайте с хлопьями.",
    ],
  },
} satisfies Recipe<IngredientId>;

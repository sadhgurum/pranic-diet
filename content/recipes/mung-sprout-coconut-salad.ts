import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "mung-sprout-coconut-salad.jpg",
  category: "salad",
  tags: ["sprouts"],
  minutes: 20,
  ingredients: [
    {
      ingredient: "mung-sprouts",
      amount: 80,
    },
    {
      ingredient: "fresh-coconut",
      amount: 12,
      substitutes: {
        europe: "desiccated-coconut",
        russia: "desiccated-coconut",
      },
    },
    {
      ingredient: "raisins",
      amount: 10,
    },
    {
      ingredient: "cashews",
      amount: 10,
    },
    {
      ingredient: "sunflower-oil",
      amount: 5,
    },
  ],
  en: {
    title: "Mung Sprout Salad with Coconut and Cashews",
    summary:
      "Mung bean sprouts tossed with coconut, toasted cashews and sweet raisins.",
    steps: [
      "Boil the mung sprouts until tender and steaming hot throughout. Drain well and leave to cool.",
      "Roughly chop the cashews. Warm the oil in a small frying pan and toast the nuts until lightly golden. Stir in the raisins and take the pan off the heat.",
      "Toss the sprouts with the grated coconut, cashews and raisins.",
    ],
    variations: [
      "Use ready-roasted unsalted cashews and toss them straight into the salad with the raisins and coconut. You can skip the oil and frying pan.",
    ],
  },
  ru: {
    title: "Салат из пророщенного маша с кокосом и кешью",
    summary: "Проростки маша с кокосом, поджаренными кешью и сладким изюмом.",
    steps: [
      "Отварите проростки маша до мягкости, чтобы они полностью прогрелись. Откиньте на сито и дайте остыть.",
      "Крупно порубите кешью. Разогрейте масло на небольшой сковороде и обжарьте орехи до легкого золотистого цвета. Добавьте изюм и снимите с огня.",
      "Смешайте проростки с тертым кокосом, кешью и изюмом.",
    ],
    variations: [
      "Возьмите готовый жареный кешью без соли и сразу смешайте с проростками, изюмом и кокосом. Масло и сковорода не понадобятся.",
    ],
  },
} satisfies Recipe<IngredientId>;

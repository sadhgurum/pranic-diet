import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "banana-date-porridge.jpg",
  category: "breakfast",
  tags: ["no-cook", "make-ahead"],
  minutes: 10,
  ingredients: [
    {
      ingredient: "banana",
      amount: 480,
    },
    {
      ingredient: "fresh-coconut",
      amount: 40,
      substitutes: {
        europe: "desiccated-coconut",
        russia: "desiccated-coconut",
      },
    },
    {
      ingredient: "honey",
      amount: 42,
    },
    {
      ingredient: "water",
      amount: 40,
    },
    {
      ingredient: "peanuts",
      amount: 50,
    },
    {
      ingredient: "dates",
      amount: 25,
    },
  ],
  en: {
    title: "Banana and Date Porridge",
    summary:
      "Ripe bananas and dates blended into a soft porridge with coconut and peanuts soaked overnight.",
    steps: [
      "Soak the peanuts overnight in the fridge in plenty of water, then drain and rinse.",
      "Peel the bananas and pit the dates. Blend them with the peanuts, coconut and honey. Add the measured water a little at a time until the porridge is as thick as you like.",
      "Divide between bowls and serve straight away.",
    ],
  },
  ru: {
    title: "Банановая каша с финиками",
    summary:
      "Мягкая каша из спелых бананов и фиников с кокосом и арахисом. Замочите арахис с вечера.",
    steps: [
      "Залейте арахис большим количеством воды и оставьте на ночь в холодильнике. Слейте воду и промойте арахис.",
      "Очистите бананы и выньте косточки из фиников. Взбейте в блендере вместе с арахисом, кокосом и медом. Понемногу подливайте отмеренную воду до нужной густоты.",
      "Разложите по тарелкам и сразу подавайте.",
    ],
  },
} satisfies Recipe<IngredientId>;

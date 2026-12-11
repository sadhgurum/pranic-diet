import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "fruity-nut-porridge.jpg",
  category: "breakfast",
  tags: ["no-cook", "make-ahead"],
  minutes: 10,
  ingredients: [
    {
      ingredient: "mango",
      amount: 400,
    },
    {
      ingredient: "fresh-coconut",
      amount: 80,
      substitutes: {
        europe: "desiccated-coconut",
        russia: "desiccated-coconut",
      },
    },
    {
      ingredient: "peanuts",
      amount: 125,
    },
    {
      ingredient: "water",
      amount: 120,
    },
    {
      ingredient: "honey",
      suggestedAmount: 15,
    },
  ],
  en: {
    title: "Fruit and Peanut Porridge",
    summary:
      "Mango, grated coconut and peanuts soaked overnight make a thick, spoonable breakfast.",
    steps: [
      "Soak the peanuts overnight in plenty of water in the fridge. Drain and rinse.",
      "Peel the mangoes, remove the stones and roughly chop the flesh. Blend with the coconut and peanuts, adding water gradually until thick and smooth.",
      "Taste and stir in honey if needed. Serve straight away.",
    ],
    variations: [
      "Use ripe bananas, apples or a mix of fruit in place of the mango. Add water to suit the fruit.",
    ],
  },
  ru: {
    title: "Фруктовая каша с арахисом",
    summary:
      "Густая каша без варки из манго, тертого кокоса и арахиса. Замочите арахис с вечера.",
    steps: [
      "Залейте арахис большим количеством воды и оставьте на ночь в холодильнике. Слейте воду и промойте арахис.",
      "Очистите манго, удалите косточки и крупно нарежьте мякоть. Взбейте с кокосом и арахисом, подливая воду понемногу до густой однородной консистенции.",
      "Попробуйте, добавьте мед по вкусу и сразу подавайте.",
    ],
    variations: [
      "Вместо манго подойдут спелые бананы, яблоки или смесь фруктов. Количество воды зависит от сочности фруктов.",
    ],
  },
} satisfies Recipe<IngredientId>;

import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "drink",
  tags: ["one-pot"],
  minutes: 25,
  ingredients: [
    {
      ingredient: "water",
      amount: 560,
    },
    {
      ingredient: "whole-coriander-seeds",
      amount: 3,
    },
    {
      ingredient: "cumin",
      amount: 1.2,
    },
    {
      ingredient: "black-peppercorns",
      amount: 0.4,
    },
    {
      ingredient: "ginger",
      amount: 12,
    },
    {
      ingredient: "ground-cardamom",
      amount: 0.3,
    },
    {
      ingredient: "jaggery",
      amount: 14,
      substitutes: {
        europe: "cane-sugar",
        russia: "cane-sugar",
      },
    },
  ],
  en: {
    title: "Sukku Coffee with Fresh Ginger",
    summary:
      "A warming blend of coriander, cumin, black pepper and ginger, sweetened with jaggery.",
    steps: [
      "Dry-toast the coriander seeds in a small pan until fragrant. Crush them with the cumin seeds and peppercorns. Grate or pound the ginger into a paste.",
      "Bring the water to the boil with the crushed spices, ginger and cardamom. Reduce the heat and simmer gently for 20 minutes.",
      "Strain, stir in the jaggery to taste and serve warm.",
    ],
  },
  ru: {
    title: "Сукку-кофе со свежим имбирем",
    summary:
      "Согревающий напиток из кориандра, зиры, черного перца и имбиря с джаггери.",
    steps: [
      "Прогрейте семена кориандра на сухой сковороде до появления аромата. Растолките их вместе с зирой и перцем горошком. Имбирь натрите или разотрите в пасту.",
      "Залейте растолченные специи, имбирь и кардамон водой и доведите до кипения. Варите 20 минут на слабом огне.",
      "Процедите напиток, добавьте джаггери по вкусу и подавайте теплым.",
    ],
  },
} satisfies Recipe<IngredientId>;

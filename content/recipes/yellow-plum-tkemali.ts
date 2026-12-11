import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "yellow-plum-tkemali.jpg",
  category: "sauce",
  tags: ["raw", "no-cook"],
  minutes: 10,
  ingredients: [
    {
      ingredient: "yellow-plums",
      amount: 96,
      note: { en: "stoned", ru: "без косточек" },
    },
    { ingredient: "coriander-seeds", amount: 0.6 },
    {
      ingredient: "dill-seeds",
      amount: 0.6,
      substitutes: { europe: "fennel", india: "fennel" },
    },
    { ingredient: "garlic", amount: 1.5 },
    { ingredient: "chilli-flakes", amount: 0.1 },
    { ingredient: "salt", amount: 2 },
  ],
  en: {
    title: "Yellow plum tkemali",
    summary:
      "A tangy Georgian-style plum sauce made raw in a blender. Good with grains, potatoes and vegetables.",
    steps: [
      "Halve the plums and remove the stones.",
      "Put the plums, coriander, dill seeds, garlic, chilli and salt in a blender.",
      "Blend until smooth. Taste and add a little more salt if needed.",
    ],
  },
  ru: {
    title: "Ткемали из желтой сливы",
    summary:
      "Кисловатый соус из слив в грузинском духе, сырой, делается в блендере. Хорош к крупам, картошке и овощам.",
    steps: [
      "Разрежьте сливы пополам и выньте косточки.",
      "Сложите в блендер сливы, кориандр, семена укропа, чеснок, чили и соль.",
      "Взбейте до однородности. Попробуйте и при необходимости досолите.",
    ],
  },
} satisfies Recipe<IngredientId>;

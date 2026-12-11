import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "drink",
  tags: ["no-cook"],
  minutes: 20,
  photo: "hot-fennel-lemonade.avif",
  ingredients: [
    { ingredient: "fennel", amount: 4 },
    { ingredient: "ground-ginger", amount: 0.6 },
    { ingredient: "boiling-water", amount: 500 },
    { ingredient: "lemon", amount: 30, note: { en: "sliced", ru: "дольками" } },
    {
      ingredient: "jaggery",
      amount: 12,
      substitutes: { europe: "cane-sugar", russia: "cane-sugar" },
    },
  ],
  en: {
    title: "Hot fennel lemonade",
    summary:
      "A warm, gently sweet drink of fennel seeds, ginger and lemon. Soothing on a cold day and after a meal.",
    steps: [
      "Put the fennel seeds and ginger in a teapot or large mug.",
      "Pour over the boiling water and leave to brew for 15 minutes.",
      "Strain, add the lemon slices and stir in the jaggery until it dissolves.",
    ],
    tips: [
      "You can sweeten it with honey instead, but wait until the drink cools to about 40 °C; very hot water spoils honey.",
      "For a deeper flavour, toast the fennel seeds lightly in a dry pan before brewing.",
    ],
  },
  ru: {
    title: "Горячий лимонад с фенхелем",
    summary:
      "Теплый, мягко-сладкий напиток из семян фенхеля, имбиря и лимона. Хорошо согревает в холод и приятен после еды.",
    steps: [
      "Положите семена фенхеля и имбирь в заварочный чайник или большую кружку.",
      "Залейте кипятком и дайте настояться 15 минут.",
      "Процедите, добавьте дольки лимона и размешайте джаггери, пока он не растворится.",
    ],
    tips: [
      "Можно подсластить медом, но только когда напиток остынет примерно до 40 °C: в очень горячей воде мед теряет свои свойства.",
      "Для более глубокого вкуса слегка обжарьте семена фенхеля на сухой сковороде перед завариванием.",
    ],
  },
} satisfies Recipe<IngredientId>;

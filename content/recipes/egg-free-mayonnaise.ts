import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "sauce",
  tags: ["no-cook"],
  minutes: 5,
  photo: "egg-free-mayonnaise.avif",
  ingredients: [
    {
      ingredient: "mustard-seeds",
      amount: 1.5,
      note: { en: "finely ground", ru: "мелко смолотые" },
    },
    {
      ingredient: "flaxseed",
      amount: 1,
      note: { en: "finely ground", ru: "мелко смолотые" },
    },
    {
      ingredient: "jaggery",
      amount: 8,
      substitutes: { europe: "cane-sugar", russia: "cane-sugar" },
    },
    { ingredient: "salt", amount: 1.5 },
    { ingredient: "water", amount: 10 },
    { ingredient: "lemon-juice", amount: 1.5 },
    {
      ingredient: "olive-oil",
      amount: 52,
      note: { en: "cold-pressed", ru: "холодного отжима" },
      substitutes: { india: "sunflower-oil" },
    },
  ],
  en: {
    title: "Egg-free mustard mayonnaise",
    summary:
      "A thick, tangy mayonnaise held together by ground mustard and flaxseed instead of egg. Made in five minutes with a blender.",
    steps: [
      "Put the ground mustard, flaxseed, jaggery, salt, water and lemon juice in a tall jug and stir until the jaggery dissolves.",
      "Start blending with a hand blender and pour in the oil in a thin stream.",
      "Keep blending until the sauce turns pale and thick.",
    ],
    tips: [
      "Golden flaxseed keeps the colour light.",
      "Honey can replace the jaggery. Without a blender you can whisk it with a fork, but it will be runnier.",
      "Keeps in a closed jar in the fridge for up to five days.",
    ],
  },
  ru: {
    title: "Горчичный майонез без яиц",
    summary:
      "Густой пикантный майонез, который держится на молотой горчице и семенах льна вместо яиц. Готовится за пять минут в блендере.",
    steps: [
      "Сложите в высокий стакан молотую горчицу, лен, джаггери, соль, воду и лимонный сок и размешайте, пока джаггери не растворится.",
      "Начните взбивать погружным блендером, тонкой струйкой вливая масло.",
      "Взбивайте, пока соус не посветлеет и не загустеет.",
    ],
    tips: [
      "С золотистым льном майонез получится светлее.",
      "Вместо джаггери можно взять мед. Без блендера соус можно взбить вилкой, но он будет жиже.",
      "В закрытой банке в холодильнике хранится до пяти дней.",
    ],
  },
} satisfies Recipe<IngredientId>;

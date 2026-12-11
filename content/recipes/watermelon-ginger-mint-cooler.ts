import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "watermelon-ginger-mint-cooler.jpg",
  category: "drink",
  tags: ["raw", "no-cook"],
  minutes: 10,
  ingredients: [
    {
      ingredient: "watermelon",
      amount: 500,
      note: {
        en: "peeled, seeded, chopped",
        ru: "без корки и косточек, кусочками",
      },
    },
    {
      ingredient: "ginger",
      amount: 7,
      note: { en: "peeled", ru: "очищенный" },
    },
    { ingredient: "mint", amount: 4, note: { en: "leaves", ru: "листья" } },
    { ingredient: "honey", amount: 42 },
    { ingredient: "salt", amount: 0.3 },
    { ingredient: "black-pepper", amount: 0.3 },
  ],
  en: {
    title: "Watermelon, ginger and mint cooler",
    summary:
      "Fresh watermelon blended with ginger, mint and honey, with a pinch of salt and pepper to sharpen the taste. Very refreshing on a hot day.",
    steps: [
      "Put the watermelon, ginger, mint, honey, salt and pepper in a blender.",
      "Blend until completely smooth.",
      "Pour through a sieve into glasses and serve.",
    ],
    tips: [
      "Chill the watermelon beforehand, or add a few ice cubes when blending.",
    ],
  },
  ru: {
    title: "Освежающий напиток из арбуза с имбирем и мятой",
    summary:
      "Свежий арбуз, взбитый с имбирем, мятой и медом, со щепоткой соли и перца для яркости вкуса. Отлично освежает в жару.",
    steps: [
      "Сложите в блендер арбуз, имбирь, мяту, мед, соль и перец.",
      "Взбейте до полной однородности.",
      "Процедите через сито в стаканы и подавайте.",
    ],
    tips: [
      "Охладите арбуз заранее или добавьте при взбивании несколько кубиков льда.",
    ],
  },
} satisfies Recipe<IngredientId>;

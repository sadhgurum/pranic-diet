import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "oat-porridge.jpg",
  category: "breakfast",
  tags: ["one-pot"],
  minutes: 10,
  ingredients: [
    { ingredient: "quick-oats", amount: 96 },
    { ingredient: "water", amount: 600 },
    { ingredient: "salt", amount: 0.4 },
    { ingredient: "sugar", amount: 14 },
    { ingredient: "vanilla-sugar", amount: 2 },
    { ingredient: "cinnamon", amount: 0.7 },
  ],
  en: {
    title: "Oat porridge",
    summary:
      "Creamy porridge with vanilla and cinnamon in ten minutes. Made this way, you won't need to force yourself to like it.",
    steps: [
      "Put the oats in a pan and cover with cold water. Add the salt, sugar, vanilla sugar and cinnamon.",
      "Bring to the boil, stirring all the time.",
      "Cook for 2 minutes, still stirring, and serve.",
    ],
    tips: [
      "Starting with cold water keeps the porridge smooth and free of lumps.",
    ],
    variations: [
      "Stir in a little cream, or top with nuts or dried fruit.",
      "For savoury oats, leave out both sugars and the cinnamon. Serve with chopped nuts and crumbled feta.",
    ],
  },
  ru: {
    title: "Овсяночка",
    summary:
      "Нежная овсянка с ванилью и корицей за десять минут. Приготовленную так, ее не придется заставлять себя любить.",
    steps: [
      "Насыпьте хлопья в кастрюлю и залейте холодной водой. Добавьте соль, сахар, ванильный сахар и корицу.",
      "Доведите до кипения, постоянно помешивая.",
      "Варите 2 минуты, продолжая помешивать, и подавайте.",
    ],
    tips: [
      "Если заливать хлопья холодной водой, каша получится гладкой, без комочков.",
    ],
    variations: [
      "Можно добавить немного сливок, орехи или сухофрукты.",
      "Для несладкой овсянки варите хлопья без обычного и ванильного сахара и корицы. Подавайте с рублеными орехами и раскрошенной брынзой.",
    ],
  },
} satisfies Recipe<IngredientId>;

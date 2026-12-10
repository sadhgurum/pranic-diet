import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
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
      "Stir in a little cream, or top with nuts or dried fruit.",
      "For a savoury version, leave out the sugar and serve with nuts and crumbled feta.",
      "Starting with cold water keeps the porridge smooth and free of lumps.",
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
      "Можно добавить немного сливок, орехи или сухофрукты.",
      "Для несладкого варианта не кладите сахар и подавайте с орехами и брынзой.",
      "Если заливать хлопья холодной водой, каша получится гладкой, без комочков.",
    ],
  },
} satisfies Recipe<IngredientId>;

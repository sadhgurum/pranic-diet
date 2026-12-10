import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "drink",
  tags: ["one-pot"],
  minutes: 15,
  photo: "ginger.avif",
  ingredients: [
    {
      ingredient: "ginger",
      amount: 10,
      note: { en: "finely grated", ru: "мелко натертый" },
    },
    { ingredient: "boiling-water", amount: 500 },
    { ingredient: "lemon-juice", amount: 7.5 },
    { ingredient: "honey", amount: 25 },
  ],
  en: {
    title: "Ginger honey drink",
    summary:
      "A warming fresh ginger brew with lemon and honey. Just right on a cold day.",
    steps: [
      "Put the grated ginger in a pan with the boiling water and simmer for 10 minutes.",
      "Strain and leave to cool to about 60 °C, warm but not hot.",
      "Stir in the lemon juice and honey.",
    ],
    tips: [
      "Add a little dried hibiscus while it simmers for a tangier, ruby-red drink.",
      "A pinch of black pepper is a good addition.",
    ],
  },
  ru: {
    title: "Имбирник",
    summary:
      "Согревающий напиток из свежего имбиря с лимоном и медом. То, что нужно в холодный день.",
    steps: [
      "Залейте тертый имбирь кипятком и варите 10 минут.",
      "Процедите и остудите примерно до 60 °C, чтобы напиток был теплым, но не горячим.",
      "Добавьте лимонный сок и мед.",
    ],
    tips: [
      "Добавьте при варке немного каркаде, получится еще интереснее.",
      "Щепотка черного перца в напитке тоже хороша.",
    ],
  },
} satisfies Recipe<IngredientId>;

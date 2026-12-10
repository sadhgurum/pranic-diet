import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "drink",
  tags: ["one-pot"],
  minutes: 10,
  photo: "apple.avif",
  ingredients: [
    {
      ingredient: "apple",
      amount: 100,
      note: { en: "sliced", ru: "нарезанное" },
    },
    { ingredient: "boiling-water", amount: 335 },
    { ingredient: "cinnamon-stick", amount: 4 },
    { ingredient: "cloves", amount: 0.2 },
    { ingredient: "star-anise", amount: 0.5 },
    { ingredient: "black-pepper", amount: 0.2 },
    { ingredient: "vanilla-extract", amount: 1.5 },
    {
      ingredient: "rosehip-syrup",
      amount: 10,
      substitutes: { europe: "honey", india: "honey" },
    },
  ],
  en: {
    title: "Spiced apple drink",
    summary:
      "A hot apple infusion with cinnamon, star anise and cloves, sweetened with rosehip syrup. Like mulled wine, without the wine.",
    steps: [
      "Put the apple slices in a small pan with the boiling water, cinnamon, cloves, star anise and pepper.",
      "Simmer gently for 5 minutes, then take off the heat.",
      "Stir in the vanilla and rosehip syrup, leave for a few minutes and serve hot.",
    ],
    tips: [
      "Instead of rosehip syrup, use a strong rosehip infusion (about half a cup) with a teaspoon of sugar.",
      "If sweetening with honey, add it once the drink is warm rather than boiling.",
    ],
  },
  ru: {
    title: "Яблочный напиток с пряностями",
    summary:
      "Горячий яблочный отвар с корицей, бадьяном и гвоздикой, подслащенный сиропом шиповника. Как глинтвейн, только без вина.",
    steps: [
      "Сложите в ковшик яблоко, кипяток, корицу, гвоздику, бадьян и перец.",
      "Варите на слабом огне 5 минут и снимите с огня.",
      "Добавьте ваниль и сироп шиповника, дайте постоять несколько минут и подавайте горячим.",
    ],
    tips: [
      "Сироп шиповника можно заменить крепким отваром шиповника (примерно полстакана) с чайной ложкой сахара.",
      "Мед добавляйте, когда напиток станет теплым, а не горячим.",
    ],
  },
} satisfies Recipe<IngredientId>;

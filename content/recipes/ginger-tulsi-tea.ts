import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "ginger-tulsi-tea.jpg",
  category: "drink",
  tags: ["one-pot"],
  minutes: 10,
  ingredients: [
    { ingredient: "water", amount: 500 },
    { ingredient: "ginger", amount: 10 },
    { ingredient: "tulsi", amount: 3 },
    { ingredient: "whole-coriander-seeds", amount: 2, optional: true },
    { ingredient: "lime-juice", amount: 5 },
    {
      ingredient: "jaggery",
      suggestedAmount: 10,
      optional: true,
      substitutes: { europe: "cane-sugar", russia: "cane-sugar" },
    },
  ],
  en: {
    title: "Ginger and Tulsi Tea",
    summary:
      "A short infusion of fresh ginger and tulsi with a squeeze of lime. Add coriander seeds for a warmer, citrusy aroma.",
    steps: [
      "Bring the water to the boil in a small pan. Lightly crush the ginger and tulsi together in a mortar.",
      "Add the ginger, tulsi and coriander seeds, if using. Simmer gently for three minutes, then strain into cups.",
      "Stir in the lime juice. Sweeten to taste, if you like, and serve warm.",
    ],
  },
  ru: {
    title: "Чай с имбирем и тулси",
    summary:
      "Напиток из свежего имбиря и тулси с соком лайма. Семена кориандра добавят теплую цитрусовую нотку.",
    steps: [
      "Доведите воду до кипения в небольшой кастрюле. Слегка разотрите имбирь и листья тулси в ступке.",
      "Положите имбирь и тулси в воду. По желанию добавьте семена кориандра. Варите на слабом огне три минуты, затем процедите и разлейте по чашкам.",
      "Добавьте сок лайма. По желанию подсластите по вкусу и подавайте теплым.",
    ],
  },
} satisfies Recipe<IngredientId>;

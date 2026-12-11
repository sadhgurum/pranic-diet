import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "cucumber-coconut-salad.jpg",
  category: "salad",
  tags: ["raw", "no-cook"],
  minutes: 10,
  ingredients: [
    {
      ingredient: "cucumber",
      amount: 200,
    },
    {
      ingredient: "bell-pepper",
      amount: 75,
    },
    {
      ingredient: "fresh-coconut",
      amount: 20,
      substitutes: {
        europe: "desiccated-coconut",
        russia: "desiccated-coconut",
      },
    },
    {
      ingredient: "ginger",
      amount: 3,
    },
    {
      ingredient: "lime-juice",
      amount: 15,
    },
    {
      ingredient: "coriander",
      amount: 5,
    },
    {
      ingredient: "curry-leaves",
      amount: 1,
      optional: true,
    },
    {
      ingredient: "salt",
      suggestedAmount: 2,
    },
    {
      ingredient: "black-pepper",
      suggestedAmount: 0.3,
    },
  ],
  en: {
    title: "Cucumber and Coconut Salad",
    summary:
      "Crisp cucumber and sweet pepper with grated coconut, ginger and lime.",
    steps: [
      "Dice the cucumber and sweet pepper. Finely grate the ginger, chop the coriander and slice the curry leaves, if using.",
      "Toss everything with the coconut and lime juice. Season with salt and black pepper and serve.",
    ],
  },
  ru: {
    title: "Салат из огурцов с кокосом",
    summary:
      "Хрустящие огурцы и сладкий перец с тертым кокосом, имбирем и лаймом.",
    steps: [
      "Нарежьте огурец и сладкий перец мелкими кубиками. Натрите имбирь, порубите кинзу и, если используете, тонко нарежьте листья карри.",
      "Добавьте кокос и сок лайма. Посолите, поперчите, перемешайте и подавайте.",
    ],
  },
} satisfies Recipe<IngredientId>;

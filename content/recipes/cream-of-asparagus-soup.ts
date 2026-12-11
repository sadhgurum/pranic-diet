import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "cream-of-asparagus-soup.jpg",
  category: "soup",
  tags: ["one-pot"],
  minutes: 30,
  ingredients: [
    {
      ingredient: "asparagus",
      amount: 195,
    },
    {
      ingredient: "butter",
      amount: 24,
    },
    {
      ingredient: "cornflour",
      amount: 14,
    },
    {
      ingredient: "vegetable-stock",
      amount: 135,
    },
    {
      ingredient: "coconut-milk",
      amount: 170,
    },
    {
      ingredient: "salt",
      amount: 1.5,
    },
    {
      ingredient: "black-pepper",
      suggestedAmount: 0.3,
    },
  ],
  en: {
    title: "Cream of Asparagus Soup",
    summary:
      "A creamy asparagus soup with coconut milk and tender asparagus tips.",
    steps: [
      "Trim any woody ends. Cut off the tips and set them aside, then chop the stalks.",
      "Melt the butter in a saucepan and cook the chopped stalks for 8 to 10 minutes, until tender. Sprinkle in the cornflour and stir over low heat for a minute. Gradually stir in the stock until the soup thickens.",
      "Take the pan off the heat and blend the soup until smooth. Return to low heat, add the coconut milk and tips, and cook gently until the tips are tender. Season with salt and pepper.",
    ],
  },
  ru: {
    title: "Крем-суп из спаржи",
    summary:
      "Нежный суп из спаржи на кокосовом молоке с целыми верхушками побегов.",
    steps: [
      "Срежьте жесткие концы спаржи. Отделите и отложите верхушки, а стебли нарежьте кусочками.",
      "Растопите сливочное масло в кастрюле и готовьте стебли 8–10 минут до мягкости. Всыпьте кукурузный крахмал и помешивайте минуту на слабом огне. Постепенно влейте бульон и перемешивайте, пока суп не загустеет.",
      "Снимите кастрюлю с огня и взбейте суп до гладкости. Верните на слабый огонь, добавьте кокосовое молоко и верхушки спаржи. Прогрейте до мягкости верхушек, посолите и поперчите.",
    ],
  },
} satisfies Recipe<IngredientId>;

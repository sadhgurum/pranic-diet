import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "tropical-smoothie.jpg",
  category: "drink",
  tags: ["no-cook"],
  minutes: 5,
  ingredients: [
    { ingredient: "banana", amount: 240 },
    {
      ingredient: "apple",
      amount: 300,
      note: { en: "cored", ru: "без сердцевины" },
    },
    { ingredient: "pineapple-juice", amount: 500 },
  ],
  en: {
    title: "Tropical smoothie",
    summary:
      "Banana, apple and pineapple juice blended into a thick, sunny smoothie. Three ingredients and five minutes.",
    steps: [
      "Peel the bananas and cut the apples into pieces.",
      "Put everything in a blender with the pineapple juice.",
      "Blend until smooth and drink straight away.",
    ],
    tips: ["Use a frozen banana for a colder, thicker smoothie."],
  },
  ru: {
    title: "Тропический смузи",
    summary:
      "Банан, яблоко и ананасовый сок, взбитые в густой солнечный смузи. Три ингредиента и пять минут.",
    steps: [
      "Очистите бананы и нарежьте яблоки кусочками.",
      "Сложите всё в блендер и влейте ананасовый сок.",
      "Взбейте до однородности и сразу пейте.",
    ],
    tips: ["С замороженным бананом смузи получится холоднее и гуще."],
  },
} satisfies Recipe<IngredientId>;

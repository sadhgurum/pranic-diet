import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "snake-gourd-salad.jpg",
  category: "salad",
  tags: [],
  minutes: 20,
  ingredients: [
    {
      ingredient: "snake-gourd",
      amount: 200,
    },
    {
      ingredient: "bell-pepper",
      amount: 60,
    },
    {
      ingredient: "tomato",
      amount: 100,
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
    title: "Snake Gourd Salad",
    summary:
      "Tender snake gourd with tomato, sweet pepper and a fresh lime and coconut dressing.",
    steps: [
      "Peel the snake gourd, halve it lengthways and scoop out the seeds. Slice thinly and boil until just tender. Drain and leave to cool.",
      "Dice the tomato and sweet pepper. Grate the ginger, chop the coriander and thinly slice the curry leaves, if using.",
      "Toss the cooled gourd with the vegetables, ginger, herbs, coconut and lime juice. Season with salt and black pepper.",
    ],
  },
  ru: {
    title: "Салат из змеевидного огурца",
    summary:
      "Ломтики трихозанта с помидором, сладким перцем, тертым кокосом и соком лайма.",
    steps: [
      "Очистите трихозант, разрежьте вдоль и удалите семена. Тонко нарежьте, отварите до мягкости и откиньте на сито. Дайте остыть.",
      "Нарежьте помидор и сладкий перец кубиками. Натрите имбирь, порубите кинзу и, если используете, тонко нарежьте листья карри.",
      "Смешайте остывший трихозант с овощами, имбирем, зеленью, кокосом и соком лайма. Посолите и поперчите.",
    ],
  },
} satisfies Recipe<IngredientId>;

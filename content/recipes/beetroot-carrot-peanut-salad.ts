import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "beetroot-carrot-peanut-salad.jpg",
  category: "salad",
  tags: ["no-cook"],
  minutes: 15,
  ingredients: [
    {
      ingredient: "beetroot",
      amount: 120,
    },
    {
      ingredient: "bell-pepper",
      amount: 60,
    },
    {
      ingredient: "peanuts",
      amount: 25,
      note: {
        en: "roasted and unsalted",
        ru: "жареный, без соли",
      },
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
    title: "Beetroot and Peanut Salad",
    summary:
      "Grated beetroot with sweet pepper, crunchy peanuts and a coconut and lime dressing.",
    steps: [
      "Peel and grate the beetroot. Dice the sweet pepper, grate the ginger and chop the coriander. Finely slice the curry leaves, if using.",
      "Toss everything with the peanuts, coconut and lime juice. Season with salt and black pepper.",
    ],
    variations: [
      "For the carrot and mustard version, replace some of the beetroot with grated carrot and use lemon juice in place of lime. Skip the coconut and add mustard seeds popped in a little hot oil.",
    ],
  },
  ru: {
    title: "Салат из свеклы с арахисом",
    summary:
      "Тертая свекла со сладким перцем, хрустящим арахисом, кокосом и соком лайма.",
    steps: [
      "Очистите и натрите свеклу. Нарежьте сладкий перец кубиками, натрите имбирь и порубите кинзу. По желанию тонко нарежьте листья карри.",
      "Добавьте арахис, кокос и сок лайма. Перемешайте, посолите и поперчите.",
    ],
    variations: [
      "Для варианта с морковью замените часть свеклы тертой морковью, а сок лайма лимонным. Вместо кокоса добавьте зерна горчицы, прогретые в небольшом количестве масла до потрескивания.",
    ],
  },
} satisfies Recipe<IngredientId>;

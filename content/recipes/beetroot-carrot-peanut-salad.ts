import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "salad",
  tags: [],
  minutes: 20,
  ingredients: [
    {
      ingredient: "beetroot",
      amount: 60,
    },
    {
      ingredient: "carrot",
      amount: 40,
    },
    {
      ingredient: "bell-pepper",
      amount: 30,
    },
    {
      ingredient: "peanuts",
      amount: 16,
    },
    {
      ingredient: "ginger",
      amount: 3,
    },
    {
      ingredient: "lemon-juice",
      amount: 12,
    },
    {
      ingredient: "coriander",
      amount: 5,
    },
    {
      ingredient: "sunflower-oil",
      amount: 6,
    },
    {
      ingredient: "mustard-seeds",
      amount: 1,
    },
    {
      ingredient: "urad-dal",
      amount: 5,
      optional: true,
    },
    {
      ingredient: "curry-leaves",
      amount: 1,
      optional: true,
    },
    {
      ingredient: "salt",
    },
    {
      ingredient: "black-pepper",
    },
  ],
  en: {
    title: "Beetroot and Carrot Salad with Peanuts",
    summary:
      "Grated beetroot and carrot with sweet pepper, crunchy peanuts and a warm mustard seed dressing.",
    steps: [
      "Peel and grate the beetroot, carrot and ginger. Finely dice the sweet pepper.",
      "Toast the peanuts in a dry frying pan until golden, then set them aside.",
      "Heat the oil over medium heat. Add the mustard seeds and let them pop. Lower the heat, stir in the urad dal, if using, and cook until golden. Add the curry leaves, if using, and take the pan off the heat once they sizzle.",
      "Toss the vegetables and peanuts with the warm seasoning, lemon juice, salt and pepper. Finish with chopped coriander.",
    ],
  },
  ru: {
    title: "Салат из свеклы и моркови с арахисом",
    summary:
      "Тертая свекла и морковь со сладким перцем, хрустящим арахисом и теплой горчичной заправкой.",
    steps: [
      "Очистите и натрите свеклу, морковь и имбирь. Сладкий перец нарежьте мелкими кубиками.",
      "Поджарьте арахис на сухой сковороде до золотистого цвета и отложите.",
      "Разогрейте масло на среднем огне. Добавьте зерна горчицы и дождитесь, когда они начнут потрескивать. Убавьте огонь и обжарьте урад-дал до золотистого цвета, если используете. Добавьте листья карри, если используете, и снимите с огня, как только они зашипят.",
      "Смешайте овощи и арахис с теплой заправкой, лимонным соком, солью и перцем. Посыпьте рубленой кинзой.",
    ],
  },
} satisfies Recipe<IngredientId>;

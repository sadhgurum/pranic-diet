import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "salad",
  tags: [],
  minutes: 15,
  ingredients: [
    {
      ingredient: "rocket-leaves",
      amount: 60,
      substitutes: {
        india: "spinach",
      },
    },
    {
      ingredient: "button-mushrooms",
      amount: 40,
    },
    {
      ingredient: "walnuts",
      amount: 20,
    },
    {
      ingredient: "olive-oil",
      amount: 12,
    },
    {
      ingredient: "lemon-juice",
      amount: 10,
    },
    {
      ingredient: "salt",
    },
    {
      ingredient: "black-pepper",
    },
  ],
  en: {
    title: "Rocket, Mushroom and Walnut Salad",
    summary:
      "Peppery leaves, tender mushrooms and walnuts with a simple lemon dressing.",
    steps: [
      "Wash and dry the leaves. Slice the mushrooms and roughly chop the walnuts.",
      "Heat half the oil in a frying pan and sauté the mushrooms until tender and golden. Let them cool slightly.",
      "Toss the leaves with the mushrooms and walnuts. Dress with the lemon juice and remaining oil, then season with salt and black pepper.",
    ],
  },
  ru: {
    title: "Салат с рукколой, шампиньонами и грецкими орехами",
    summary:
      "Пряная руккола, нежные шампиньоны и грецкие орехи с лимонной заправкой.",
    steps: [
      "Промойте и обсушите зелень. Нарежьте шампиньоны ломтиками, а орехи крупно порубите.",
      "Разогрейте на сковороде половину масла и обжарьте грибы до мягкости и золотистого цвета. Дайте им немного остыть.",
      "Смешайте зелень, грибы и орехи. Заправьте лимонным соком и оставшимся маслом, посолите и поперчите.",
    ],
  },
} satisfies Recipe<IngredientId>;

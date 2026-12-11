import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "rocket-mushroom-walnut-salad.jpg",
  category: "salad",
  tags: ["raw", "no-cook"],
  minutes: 10,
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
      suggestedAmount: 1,
    },
    {
      ingredient: "black-pepper",
      suggestedAmount: 0.3,
    },
  ],
  en: {
    title: "Rocket, Mushroom and Walnut Salad",
    summary:
      "Peppery leaves, thinly sliced button mushrooms and walnuts with a lemon dressing.",
    steps: [
      "Wash and dry the leaves. Wipe the button mushrooms clean, slice them thinly and roughly chop the walnuts.",
      "Gently toss the leaves, mushrooms and walnuts with the lemon juice and olive oil. Season with salt and black pepper.",
    ],
    variations: [
      "For a warm version, sauté the mushrooms in half the olive oil until golden. Let them cool slightly before tossing with the leaves and the remaining dressing.",
    ],
  },
  ru: {
    title: "Салат с рукколой, шампиньонами и грецкими орехами",
    summary:
      "Пряная руккола, тонкие ломтики шампиньонов и грецкие орехи с лимонной заправкой.",
    steps: [
      "Промойте и обсушите зелень. Протрите шампиньоны, нарежьте их тонкими ломтиками и крупно порубите орехи.",
      "Аккуратно перемешайте зелень, грибы и орехи с лимонным соком и оливковым маслом. Посолите и поперчите.",
    ],
    variations: [
      "Для теплой подачи обжарьте шампиньоны в половине оливкового масла до золотистого цвета. Дайте им немного остыть и добавьте к зелени. Заправьте оставшимся маслом и лимонным соком.",
    ],
  },
} satisfies Recipe<IngredientId>;

import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "mashed-potatoes.jpg",
  category: "side",
  tags: ["one-pot"],
  minutes: 25,
  ingredients: [
    {
      ingredient: "potato",
      amount: 340,
      note: { en: "in large cubes", ru: "крупными кубиками" },
    },
    { ingredient: "water", amount: 750 },
    { ingredient: "coconut-milk", amount: 95 },
    {
      ingredient: "olive-oil",
      amount: 34,
      substitutes: { india: "sunflower-oil" },
    },
    {
      ingredient: "herbes-de-provence",
      amount: 2,
      substitutes: { india: "oregano" },
    },
    { ingredient: "salt", amount: 3 },
    { ingredient: "black-pepper", amount: 0.3 },
    { ingredient: "soy-sauce", amount: 34, optional: true },
  ],
  en: {
    title: "Mashed potatoes with coconut milk",
    summary:
      "Soft, creamy mashed potatoes made with coconut milk and olive oil instead of butter. A quick, comforting side.",
    steps: [
      "Put the potatoes in a pot, cover with the water and boil for 10 to 15 minutes, until soft.",
      "Drain off the water.",
      "Add the coconut milk, oil, herbs, salt, pepper and soy sauce, if using.",
      "Mash everything with a potato masher until smooth and serve hot.",
    ],
    tips: [
      "Ordinary milk works instead of coconut milk.",
      "Black pepper alone is enough to make it tasty; sambar masala or curry powder also suit it.",
      "If you use soy sauce, add less salt. A crumbled sheet of nori gives a gentle sea flavour.",
      "Serve with yoghurt and mint sauce.",
    ],
  },
  ru: {
    title: "Картофельное пюре на кокосовом молоке",
    summary:
      "Нежное сливочное пюре на кокосовом молоке и оливковом масле вместо сливочного. Быстрый и уютный гарнир.",
    steps: [
      "Положите картофель в кастрюлю, залейте водой и варите 10–15 минут до мягкости.",
      "Слейте воду.",
      "Добавьте кокосовое молоко, масло, травы, соль, перец и, по желанию, соевый соус.",
      "Разомните всё толкушкой до однородности и подавайте горячим.",
    ],
    tips: [
      "Вместо кокосового молока можно взять обычное.",
      "Даже с одним черным перцем получается вкусно. Подойдут также самбар-масала или карри.",
      "С соевым соусом солите меньше. Раскрошенный лист нори добавит легкий морской вкус.",
      "Подавайте с йогуртовым соусом с мятой.",
    ],
  },
} satisfies Recipe<IngredientId>;

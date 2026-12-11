import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "sprouts-and-poha-salad.jpg",
  category: "salad",
  tags: ["sprouts", "no-cook"],
  minutes: 15,
  ingredients: [
    {
      ingredient: "poha",
      amount: 80,
      substitutes: { europe: "cooked-rice", russia: "cooked-rice" },
    },
    {
      ingredient: "cucumber",
      amount: 105,
      note: { en: "diced", ru: "кубиками" },
    },
    {
      ingredient: "tomato",
      amount: 145,
      note: { en: "diced", ru: "кубиками" },
    },
    {
      ingredient: "cauliflower",
      amount: 10,
      note: { en: "raw, finely chopped", ru: "сырая, мелко нарезанная" },
    },
    { ingredient: "mung-sprouts", amount: 20 },
    {
      ingredient: "coriander",
      amount: 4,
      note: { en: "finely chopped", ru: "мелко нарезанная" },
    },
    {
      ingredient: "olive-oil",
      amount: 24,
      substitutes: { india: "sesame-oil" },
    },
    { ingredient: "lemon-juice", amount: 12 },
    { ingredient: "salt", amount: 2 },
    { ingredient: "black-pepper", amount: 0.3 },
  ],
  en: {
    title: "Sprouts and poha salad",
    summary:
      "A fresh, crunchy salad of flattened rice, raw vegetables and mung bean sprouts with a lemon dressing. Light, but it keeps you going.",
    steps: [
      "Rinse the poha (the thick kind is best) in a sieve under running water two or three times, then let it drain so it stays only slightly damp and soft.",
      "Put the cucumber, tomatoes, cauliflower, sprouts and coriander in a bowl.",
      "Add the poha, olive oil, lemon juice, salt and pepper.",
      "Toss gently and serve.",
    ],
    tips: [
      "Where poha is hard to find, use cold cooked rice instead; it needs no rinsing.",
      "Any soft herb works in place of coriander: parsley, dill or a little mint.",
    ],
  },
  ru: {
    title: "Салат из проростков и рисовых хлопьев",
    summary:
      "Свежий хрустящий салат из плющеного риса, сырых овощей и пророщенного маша с лимонной заправкой. Легкий, но сытный.",
    steps: [
      "Промойте поху (лучше толстую) в сите под проточной водой два-три раза и дайте стечь, чтобы она осталась чуть влажной и мягкой.",
      "Сложите в миску огурец, помидоры, цветную капусту, проростки и кинзу.",
      "Добавьте поху, оливковое масло, лимонный сок, соль и перец.",
      "Аккуратно перемешайте и подавайте.",
    ],
    tips: [
      "Если поху трудно найти, возьмите холодный вареный рис, его промывать не нужно.",
      "Вместо кинзы подойдет любая нежная зелень: петрушка, укроп или немного мяты.",
    ],
  },
} satisfies Recipe<IngredientId>;

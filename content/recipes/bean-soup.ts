import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "soup",
  tags: [],
  minutes: 40,
  photo: "beans-soup.avif",
  ingredients: [
    {
      ingredient: "red-beans-cooked",
      amount: 225,
      note: { en: "tinned, drained", ru: "консервированная, без жидкости" },
    },
    { ingredient: "boiling-water", amount: 290 },
    { ingredient: "paprika", amount: 1.5 },
    { ingredient: "chilli-flakes", amount: 0.1 },
    {
      ingredient: "pink-pepper",
      amount: 0.3,
      substitutes: { india: "black-pepper" },
    },
    { ingredient: "oregano", amount: 0.2 },
    { ingredient: "cumin", amount: 0.5 },
    { ingredient: "sunflower-oil", amount: 3.5 },
    {
      ingredient: "onion",
      amount: 26,
      optional: true,
      note: { en: "chopped", ru: "нарезанный" },
    },
    {
      ingredient: "tomato",
      amount: 225,
      note: { en: "sliced", ru: "дольками" },
    },
    {
      ingredient: "garlic",
      amount: 3.5,
      note: { en: "finely chopped", ru: "мелко нарезанный" },
    },
    { ingredient: "salt", amount: 4 },
    {
      ingredient: "parsley",
      amount: 10,
      optional: true,
      substitutes: { india: "coriander" },
    },
    {
      ingredient: "feta-cheese",
      amount: 50,
      optional: true,
      substitutes: { india: "paneer" },
    },
  ],
  en: {
    title: "Red bean soup",
    summary:
      "The most filling of the soups: red beans simmered with cumin, oregano and paprika, finished with fresh tomatoes.",
    steps: [
      "Rinse the beans in a sieve and pour boiling water from the kettle over them.",
      "Put the beans in a pot with the measured boiling water, paprika, chilli, pink pepper, oregano and cumin. Cover and simmer on a low heat for 20 minutes.",
      "Meanwhile, warm the oil in a small pan and fry the onion, if using, until golden, then add it to the soup.",
      "Add the tomatoes, garlic and salt and cook for 2 more minutes.",
      "Serve with fresh parsley and crumbled feta, if you like.",
    ],
    tips: [
      "Grind the spices before adding them for a fuller flavour.",
      "To use dried beans, take about 65 g for two. Soak them for 6 to 8 hours, change the water, bring to the boil, drain, cover with fresh water and simmer for about an hour before starting the soup.",
    ],
  },
  ru: {
    title: "Бобовый суп",
    summary:
      "Самый сытный из супов: красная фасоль с зирой, орегано и паприкой, а в конце — свежие помидоры.",
    steps: [
      "Промойте фасоль в дуршлаге и ошпарьте кипятком из чайника.",
      "Переложите фасоль в кастрюлю, влейте отмеренный кипяток, добавьте паприку, чили, розовый перец, орегано и зиру. Накройте крышкой и варите на тихом огне 20 минут.",
      "Тем временем разогрейте масло в небольшой сковороде и обжарьте лук до золотистого цвета, если используете, затем добавьте его в суп.",
      "Добавьте помидоры, чеснок и соль и варите еще 2 минуты.",
      "Подавайте со свежей петрушкой и брынзой по желанию.",
    ],
    tips: [
      "Специи лучше перемолоть перед тем, как добавить в суп: вкус будет ярче.",
      "Если берете сухую фасоль, на двоих нужно около 65 г. Замочите ее на 6–8 часов, смените воду, доведите до кипения, слейте, залейте свежей водой и варите около часа, а потом готовьте суп.",
    ],
  },
} satisfies Recipe<IngredientId>;

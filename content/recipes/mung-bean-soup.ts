import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "soup",
  tags: ["one-pot"],
  minutes: 45,
  photo: "mash.avif",
  ingredients: [
    { ingredient: "mung-beans", amount: 88 },
    {
      ingredient: "carrot",
      amount: 66,
      note: { en: "diced", ru: "кубиками" },
    },
    { ingredient: "boiling-water", amount: 655 },
    { ingredient: "cumin", amount: 0.9 },
    { ingredient: "bay-leaf", amount: 0.2 },
    {
      ingredient: "tomato",
      amount: 88,
      note: { en: "chopped", ru: "нарезанные" },
    },
    { ingredient: "salt", amount: 5 },
    { ingredient: "garlic", amount: 4.5 },
    {
      ingredient: "parsley",
      amount: 13,
      note: { en: "chopped", ru: "рубленая" },
      substitutes: { india: "coriander" },
    },
  ],
  en: {
    title: "Mung bean soup",
    summary:
      "A simple, nourishing soup of whole mung beans and carrot. It mostly cooks by itself.",
    steps: [
      "Rinse the mung beans.",
      "Put them in a pot with the carrot, boiling water, cumin and bay leaf. Simmer for about 40 minutes, until the beans are soft.",
      "Add the tomatoes and salt, bring back to the boil and turn off the heat.",
      "Stir in the garlic and parsley just before serving.",
    ],
    tips: [
      "Soak the mung beans overnight and they will cook in about 25 minutes.",
    ],
  },
  ru: {
    title: "Суп из маша",
    summary:
      "Простой сытный суп из цельного маша с морковью. Варится почти сам.",
    steps: [
      "Промойте маш.",
      "Положите его в кастрюлю с морковью, залейте кипятком, добавьте зиру и лавровый лист. Варите около 40 минут, пока маш не станет мягким.",
      "Добавьте помидоры и соль, доведите до кипения и выключите.",
      "Перед подачей добавьте чеснок и петрушку.",
    ],
    tips: ["Если замочить маш на ночь, он сварится примерно за 25 минут."],
  },
} satisfies Recipe<IngredientId>;

import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "side",
  tags: ["one-pot"],
  minutes: 25,
  photo: "buckwheat.avif",
  ingredients: [
    { ingredient: "buckwheat", amount: 100 },
    { ingredient: "ghee", amount: 5 },
    {
      ingredient: "khmeli-suneli",
      amount: 0.4,
      substitutes: { europe: "herbes-de-provence" },
    },
    { ingredient: "coriander-seeds", amount: 0.2 },
    {
      ingredient: "carrot",
      amount: 59,
      note: { en: "grated", ru: "тертая" },
    },
    {
      ingredient: "bell-pepper",
      amount: 59,
      note: { en: "finely sliced", ru: "тонкой соломкой" },
    },
    { ingredient: "sugar", amount: 2.5 },
    { ingredient: "salt", amount: 2.5 },
    { ingredient: "boiling-water", amount: 255 },
    {
      ingredient: "dill",
      amount: 4.5,
      note: { en: "chopped", ru: "рубленый" },
    },
  ],
  en: {
    title: "Namaste buckwheat",
    summary:
      "Fluffy buckwheat cooked with carrot, sweet pepper and warm spices. The most filling and easy-going of grains.",
    steps: [
      "Rinse the buckwheat.",
      "Warm the ghee in a pot and fry the khmeli suneli and coriander for a few seconds.",
      "Add the carrot and pepper and fry for 2 to 3 minutes.",
      "Add the buckwheat, sugar and salt and pour in the boiling water. Cover and cook on a high heat for 10 minutes, then on a low heat for 6 minutes.",
      "Stir in the dill before serving.",
    ],
    tips: [
      "Short of time? Fry only the spices, then add the vegetables raw together with the buckwheat.",
    ],
  },
  ru: {
    title: "Гречка «Намасте»",
    summary:
      "Рассыпчатая гречка с морковью, сладким перцем и теплыми специями. Самая сытная и легкая для пищеварения крупа.",
    steps: [
      "Промойте гречку.",
      "Разогрейте в кастрюле топленое масло и обжарьте хмели-сунели и кориандр несколько секунд.",
      "Добавьте морковь и перец и обжаривайте 2–3 минуты.",
      "Всыпьте гречку, сахар и соль и залейте кипятком. Варите под крышкой 10 минут на сильном огне, затем 6 минут на слабом.",
      "Перед подачей добавьте укроп.",
    ],
    tips: [
      "Если некогда, обжарьте только специи, а овощи добавьте сырыми вместе с гречкой.",
    ],
  },
} satisfies Recipe<IngredientId>;

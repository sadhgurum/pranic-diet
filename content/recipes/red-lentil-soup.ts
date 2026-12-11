import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "soup",
  tags: ["one-pot"],
  minutes: 20,
  photo: "soup-lentils.avif",
  ingredients: [
    { ingredient: "red-lentils", amount: 65 },
    { ingredient: "boiling-water", amount: 500 },
    {
      ingredient: "tomato",
      amount: 100,
      note: { en: "chopped", ru: "нарезанные" },
    },
    { ingredient: "cumin", amount: 1 },
    { ingredient: "ground-ginger", amount: 0.3 },
    { ingredient: "bay-leaf", amount: 0.2 },
    { ingredient: "sugar", amount: 1.5 },
    { ingredient: "salt", amount: 4 },
    { ingredient: "chilli-flakes", amount: 0.2, optional: true },
    { ingredient: "garlic", amount: 5, optional: true },
    {
      ingredient: "coriander",
      amount: 10,
      note: { en: "chopped", ru: "рубленая" },
    },
  ],
  en: {
    title: "Red lentil soup",
    summary:
      "A light, warming soup ready in twenty minutes. Red lentils need no soaking and cook soft on their own.",
    steps: [
      "Rinse the lentils until the water runs clear.",
      "Put them in a pot with the boiling water, cumin, ginger, bay leaf, sugar and chilli, if using. Simmer for 12 to 15 minutes, until soft.",
      "Add the tomatoes and salt, bring back to the boil and turn off the heat.",
      "Stir in the garlic, if using, and the coriander just before serving.",
    ],
    variations: [
      "For a Thai-Indian version, add 2 tablespoons of desiccated coconut and a little more sugar, or use coconut milk instead of the sugar.",
    ],
  },
  ru: {
    title: "Чечевичный суп",
    summary:
      "Легкий согревающий суп за двадцать минут. Красную чечевицу не нужно замачивать, она сама разваривается.",
    steps: [
      "Промойте чечевицу до прозрачной воды.",
      "Залейте ее кипятком, добавьте зиру, имбирь, лавровый лист, сахар и, по желанию, чили. Варите 12–15 минут, пока чечевица не станет мягкой.",
      "Добавьте помидоры и соль, доведите до кипения и выключите.",
      "Перед подачей добавьте чеснок, если используете, и кинзу.",
    ],
    variations: [
      "Для тайско-индийского варианта добавьте 2 ст. л. кокосовой стружки и чуть больше сахара или замените сахар кокосовым молоком.",
    ],
  },
} satisfies Recipe<IngredientId>;

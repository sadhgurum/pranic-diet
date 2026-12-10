import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "salad",
  tags: ["raw", "no-cook", "make-ahead"],
  minutes: 10,
  photo: "carrot.avif",
  ingredients: [
    {
      ingredient: "carrot",
      amount: 335,
      note: { en: "sweet, grated", ru: "сладкая, тертая" },
    },
    {
      ingredient: "garlic",
      amount: 6.5,
      note: { en: "grated", ru: "тертый" },
    },
    { ingredient: "sunflower-oil", amount: 20, optional: true },
    { ingredient: "lemon-juice", amount: 30 },
    { ingredient: "honey", amount: 9 },
    { ingredient: "sesame-seeds", amount: 12 },
    {
      ingredient: "coriander",
      amount: 20,
      note: { en: "chopped", ru: "рубленая" },
    },
    { ingredient: "coriander-seeds", amount: 1 },
    { ingredient: "black-pepper", amount: 0.4 },
    { ingredient: "chilli-flakes", amount: 0.4 },
    { ingredient: "salt", amount: 4 },
  ],
  en: {
    title: "Korean-style carrot salad",
    summary:
      "Tangy, gently spiced grated carrot with sesame and coriander. It disappears fast, so make plenty.",
    steps: [
      "Grate the carrots and garlic into a bowl.",
      "Add the oil, if using, the lemon juice, honey, sesame seeds, fresh and ground coriander, pepper, chilli and salt, and mix well.",
      "Cover and leave in the fridge for 3 to 8 hours before serving.",
    ],
    tips: ["It keeps well for a few days in a closed container in the fridge."],
  },
  ru: {
    title: "Морковь по-корейски",
    summary:
      "Пикантная тертая морковь с кунжутом и кинзой. Съедается мгновенно, так что делайте побольше.",
    steps: [
      "Натрите морковь и чеснок в миску.",
      "Добавьте масло, если используете, лимонный сок, мед, кунжут, кинзу, молотый кориандр, перец, чили и соль и хорошо перемешайте.",
      "Накройте и уберите в холодильник на 3–8 часов.",
    ],
    tips: [
      "В закрытом контейнере в холодильнике хорошо хранится несколько дней.",
    ],
  },
} satisfies Recipe<IngredientId>;

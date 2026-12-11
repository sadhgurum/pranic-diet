import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "cashew-mayonnaise.jpg",
  category: "sauce",
  tags: ["no-cook", "make-ahead"],
  minutes: 5,
  ingredients: [
    { ingredient: "cashews", amount: 31, note: { en: "raw", ru: "сырые" } },
    { ingredient: "water", amount: 45 },
    { ingredient: "lemon-juice", amount: 1 },
    { ingredient: "salt", amount: 0.7 },
  ],
  en: {
    title: "Cashew mayonnaise",
    summary:
      "A creamy, mild mayonnaise made from soaked cashews, water and lemon. Good in salads, on bread and with potatoes.",
    steps: [
      "Cover the cashews with water and leave them to soak overnight, or for at least 30 minutes.",
      "Drain them and put them in a blender with the measured water, lemon juice and salt.",
      "Blend until completely smooth. Add a little more water if you prefer it thinner.",
    ],
    tips: [
      "Soaking time is not included in the cooking time. Hot water speeds it up.",
    ],
    variations: [
      "A pinch of ground mustard gives it a sharper, more classic taste.",
    ],
  },
  ru: {
    title: "Майонез из кешью",
    summary:
      "Нежный сливочный майонез из замоченных кешью, воды и лимонного сока. Хорош в салатах, на хлебе и с картофелем.",
    steps: [
      "Залейте кешью водой и оставьте на ночь или хотя бы на 30 минут.",
      "Слейте воду и сложите орехи в блендер вместе с отмеренной водой, лимонным соком и солью.",
      "Взбейте до полной гладкости. Если хочется пожиже, добавьте еще немного воды.",
    ],
    tips: [
      "Время замачивания в общее время не входит. В горячей воде орехи размокают быстрее.",
    ],
    variations: [
      "Щепотка молотой горчицы сделает вкус острее и ближе к классическому.",
    ],
  },
} satisfies Recipe<IngredientId>;

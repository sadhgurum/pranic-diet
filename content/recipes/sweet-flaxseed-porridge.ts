import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "breakfast",
  tags: ["raw", "no-cook"],
  minutes: 5,
  photo: "len.avif",
  ingredients: [
    {
      ingredient: "flaxseed",
      amount: 61,
      note: { en: "golden if possible", ru: "лучше белый" },
    },
    { ingredient: "honey", amount: 40 },
    { ingredient: "water", amount: 500 },
    { ingredient: "berries", amount: 17 },
  ],
  en: {
    title: "Sweet flaxseed porridge",
    summary:
      "A raw porridge whizzed up in a blender in five minutes. An easy way to bring flaxseed into your diet now and then.",
    steps: [
      "Put everything in a powerful blender and blend until smooth.",
      "Eat straight away, or leave for about 15 minutes to thicken.",
    ],
    tips: [
      "Golden flaxseed is milder and softer than brown, with no fishy note.",
      "Use 4 dates instead of the honey, and any dried fruit instead of the berries.",
      "If flaxseed doesn't suit you, avocado or walnuts are good alternatives.",
    ],
  },
  ru: {
    title: "Сладкая льняная каша",
    summary:
      "Сырая каша, которая готовится в блендере за пять минут. Простой способ иногда включать лен в рацион.",
    steps: [
      "Сложите всё в мощный блендер и измельчите до однородности.",
      "Ешьте сразу или оставьте минут на 15, чтобы каша загустела.",
    ],
    tips: [
      "Белый лен нежнее и вкуснее коричневого и не пахнет рыбой.",
      "Вместо меда можно взять 4 финика, а вместо ягод — любые сухофрукты.",
      "Если лен совсем не нравится, замените его авокадо или грецкими орехами.",
    ],
  },
} satisfies Recipe<IngredientId>;

import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "dessert",
  tags: ["raw", "no-cook"],
  minutes: 20,
  photo: "orange-balls.avif",
  ingredients: [
    {
      ingredient: "green-buckwheat",
      amount: 29,
      substitutes: { europe: "buckwheat" },
    },
    {
      ingredient: "dates",
      amount: 105,
      note: { en: "stoned", ru: "без косточек" },
    },
    { ingredient: "cocoa", amount: 4.5 },
    {
      ingredient: "orange-zest",
      amount: 0.3,
      note: { en: "fresh", ru: "свежая" },
    },
    { ingredient: "ground-cardamom", amount: 0.1 },
    { ingredient: "cinnamon", amount: 0.3 },
  ],
  en: {
    title: "Orange cocoa balls",
    summary:
      "Chocolatey date sweets with a hint of orange, cardamom and cinnamon. No baking and no added sugar.",
    steps: [
      "Grind the buckwheat to flour in a coffee grinder. Set a spoonful aside for rolling.",
      "Put the dates through a mincer, or chop them finely in a food processor.",
      "Mix the dates with the buckwheat flour, cocoa, orange zest, cardamom and cinnamon.",
      "Roll into small balls and coat them in the reserved buckwheat flour or a little cocoa.",
    ],
    tips: [
      "Make a double or triple batch, but keep the proportions as they are.",
    ],
  },
  ru: {
    title: "Апельсиновые шарики",
    summary:
      "Шоколадные конфеты из фиников с ноткой апельсина, кардамона и корицы. Без выпечки и без сахара.",
    steps: [
      "Измельчите гречку в кофемолке в муку. Ложку отложите для обсыпки.",
      "Пропустите финики через мясорубку или мелко порубите в блендере.",
      "Смешайте финики с гречневой мукой, какао, цедрой, кардамоном и корицей.",
      "Скатайте небольшие шарики и обваляйте в отложенной гречневой муке или в какао.",
    ],
    tips: [
      "Можно сделать сразу в несколько раз больше, но пропорции не меняйте.",
    ],
  },
} satisfies Recipe<IngredientId>;

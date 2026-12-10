import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "dessert",
  tags: ["raw", "no-cook"],
  minutes: 20,
  photo: "lemon-balls.avif",
  ingredients: [
    { ingredient: "dried-apricots", amount: 125 },
    { ingredient: "desiccated-coconut", amount: 25 },
    { ingredient: "lemon-juice", amount: 12 },
    {
      ingredient: "mint",
      amount: 2.5,
      note: { en: "finely chopped", ru: "мелко нарезанная" },
    },
    {
      ingredient: "lemon-zest",
      amount: 2,
      note: {
        en: "finely grated, for rolling",
        ru: "мелко натертая, для обсыпки",
      },
    },
  ],
  en: {
    title: "Lemon apricot balls",
    summary:
      "Bright, tangy sweets of dried apricots, coconut, lemon and mint. Ready in twenty minutes with no cooking.",
    steps: [
      "Put the dried apricots through a mincer, or chop them finely in a food processor.",
      "Mix in the coconut, lemon juice and mint.",
      "Roll into small balls and coat them in the lemon zest, or in a little more coconut.",
    ],
    tips: [
      "Dried, ground lemon zest is even better for coating: dry the peel and grind it in a coffee grinder.",
      "A single drop of food-grade peppermint oil can replace the fresh mint.",
      "Make a bigger batch if you like, but keep the proportions.",
    ],
  },
  ru: {
    title: "Лимонные шарики",
    summary:
      "Яркие кисло-сладкие конфеты из кураги, кокоса, лимона и мяты. Двадцать минут и никакой варки.",
    steps: [
      "Пропустите курагу через мясорубку или мелко порубите в блендере.",
      "Вмешайте кокосовую стружку, лимонный сок и мяту.",
      "Скатайте небольшие шарики и обваляйте их в цедре или в кокосовой стружке.",
    ],
    tips: [
      "Для обсыпки еще лучше сушеная молотая цедра: высушите кожуру и смелите в кофемолке.",
      "Вместо свежей мяты можно взять одну каплю пищевого мятного масла.",
      "Можно сделать больше, но соблюдайте пропорции.",
    ],
  },
} satisfies Recipe<IngredientId>;

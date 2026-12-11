import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "mung-sprout-salad-with-cashews-and-raisins.jpg",
  category: "salad",
  tags: ["sprouts"],
  minutes: 15,
  ingredients: [
    {
      ingredient: "mung-sprouts",
      amount: 180,
    },
    {
      ingredient: "raisins",
      amount: 25,
    },
    {
      ingredient: "cashews",
      amount: 25,
      note: { en: "roasted and unsalted", ru: "жареный, без соли" },
    },
    {
      ingredient: "fresh-coconut",
      amount: 25,
      substitutes: {
        europe: "desiccated-coconut",
        russia: "desiccated-coconut",
      },
    },
  ],
  en: {
    title: "Mung Sprout Salad with Cashews and Raisins",
    summary:
      "Mung sprouts tossed with grated coconut, golden cashews and plump raisins.",
    steps: [
      "Cook the mung sprouts thoroughly in boiling water until tender, then drain well and let them cool.",
      "Toss the sprouts with finely grated coconut, cashews and raisins. Serve at room temperature.",
    ],
    tips: [
      "Use ready-to-cook mung sprouts, or sprout the beans ahead of time.",
    ],
    variations: [
      "If you have plain cashews, toast them in a little coconut oil. Stir in the raisins just before taking the pan off the heat so they plump up, then toss both through the salad.",
    ],
  },
  ru: {
    title: "Салат из пророщенного маша с кешью и изюмом",
    summary:
      "Пророщенный маш с тертым кокосом, золотистыми кешью и мягким изюмом.",
    steps: [
      "Отварите проростки маша в кипящей воде до полной готовности и мягкости. Откиньте на сито и дайте остыть.",
      "Смешайте проростки с мелко натертым кокосом, кешью и изюмом. Подавайте при комнатной температуре.",
    ],
    tips: ["Возьмите готовые проростки маша или прорастите маш заранее."],
    variations: [
      "Если у вас необжаренный кешью, подрумяньте его в небольшом количестве кокосового масла. Перед тем как снять сковороду с огня, добавьте изюм и дайте ему немного набухнуть. Перемешайте кешью и изюм с салатом.",
    ],
  },
} satisfies Recipe<IngredientId>;

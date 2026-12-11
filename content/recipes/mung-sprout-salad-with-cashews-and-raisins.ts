import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "salad",
  tags: ["sprouts"],
  minutes: 20,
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
    },
    {
      ingredient: "coconut-oil",
      amount: 5,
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
      "Heat the oil over low heat. Stir the cashews until golden, then add the raisins and stir briefly until they plump up. Take the pan off the heat.",
      "Toss the sprouts with finely grated coconut, cashews and raisins. Serve at room temperature.",
    ],
    tips: [
      "Use ready-to-cook mung sprouts, or sprout the beans ahead of time.",
    ],
  },
  ru: {
    title: "Салат из пророщенного маша с кешью и изюмом",
    summary:
      "Пророщенный маш с тертым кокосом, золотистыми кешью и мягким изюмом.",
    steps: [
      "Отварите проростки маша в кипящей воде до полной готовности и мягкости. Откиньте на сито и дайте остыть.",
      "Разогрейте масло на слабом огне. Обжарьте кешью до золотистого цвета, затем добавьте изюм и, помешивая, прогрейте, пока он не набухнет. Снимите сковороду с огня.",
      "Смешайте проростки с мелко натертым кокосом, кешью и изюмом. Подавайте при комнатной температуре.",
    ],
    tips: ["Возьмите готовые проростки маша или прорастите маш заранее."],
  },
} satisfies Recipe<IngredientId>;

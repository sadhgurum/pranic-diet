import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "rosehip-drink.jpg",
  category: "drink",
  tags: ["make-ahead"],
  minutes: 20,
  ingredients: [
    { ingredient: "dried-rosehips", amount: 50 },
    { ingredient: "water", amount: 500 },
    { ingredient: "honey", suggestedAmount: 15, optional: true },
  ],
  en: {
    title: "Rosehip drink",
    summary:
      "A deep red, gently tart rosehip infusion. Make a concentrate and dilute it through the day.",
    steps: [
      "Lightly crush the rosehips in a mortar or with a rolling pin.",
      "Put them in a pan with the water, bring to the boil and simmer for 15 minutes.",
      "Pour everything into a thermos, or cover the pan well, and leave to steep for several hours or overnight.",
      "Strain through a fine sieve or muslin to remove the tiny hairs.",
      "Dilute with water to taste and sweeten with honey, if you like, once warm rather than hot.",
    ],
    tips: [
      "A pressure cooker gives an even richer drink: cook whole rosehips for about an hour and a half.",
      "Steeping time is not counted in the time above.",
    ],
  },
  ru: {
    title: "Напиток из шиповника",
    summary:
      "Темно-красный кисловатый отвар шиповника. Получается концентрат, который можно разбавлять в течение дня.",
    steps: [
      "Слегка раздавите шиповник в ступке или скалкой.",
      "Залейте водой, доведите до кипения и варите 15 минут.",
      "Перелейте всё в термос или плотно накройте кастрюлю и оставьте настаиваться на несколько часов или на ночь.",
      "Процедите через мелкое сито или марлю, чтобы убрать ворсинки.",
      "Разбавьте водой по вкусу и, по желанию, добавьте мед в теплый, а не горячий напиток.",
    ],
    tips: [
      "В скороварке напиток выходит еще насыщеннее: варите целый шиповник около полутора часов.",
      "Время настаивания в указанное время не входит.",
    ],
  },
} satisfies Recipe<IngredientId>;

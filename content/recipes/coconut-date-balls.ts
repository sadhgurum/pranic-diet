import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "dessert",
  tags: ["raw", "no-cook"],
  minutes: 20,
  photo: "raf.avif",
  ingredients: [
    {
      ingredient: "dates",
      amount: 80,
      note: { en: "stoned", ru: "без косточек" },
    },
    { ingredient: "raisins", amount: 40, note: { en: "dark", ru: "темный" } },
    { ingredient: "desiccated-coconut", amount: 16 },
    {
      ingredient: "desiccated-coconut",
      amount: 10,
      note: { en: "for rolling", ru: "для обсыпки" },
    },
  ],
  en: {
    title: "Coconut date balls",
    summary:
      "Soft sweets of dates and raisins rolled in coconut. Three ingredients and no cooking.",
    steps: [
      "Put the dates and raisins through a mincer, or chop them finely in a food processor.",
      "Mix in the coconut.",
      "Roll into small balls and coat them in the remaining coconut.",
    ],
    tips: [
      "No time to roll? Just eat it with a spoon.",
      "Keep in the fridge.",
      "Soft dates and dark raisins give the best result.",
    ],
    variations: [
      "For a crunchy variation, use 120 g of soft dates in place of the dates and raisins for two servings. Fold in 10 g each of chopped cashews, chopped almonds and pumpkin seeds before rolling the balls in coconut. This variation contains nuts.",
    ],
  },
  ru: {
    title: "Финиково-кокосовые шарики",
    summary:
      "Мягкие конфеты из фиников и изюма в кокосовой стружке. Три ингредиента и никакой варки.",
    steps: [
      "Пропустите финики и изюм через мясорубку или мелко порубите в блендере.",
      "Вмешайте кокосовую стружку.",
      "Скатайте небольшие шарики и обваляйте их в оставшейся стружке.",
    ],
    tips: [
      "Можно ничего не катать и есть ложкой.",
      "Храните в холодильнике.",
      "Лучше всего получается с мягкими финиками и темным изюмом.",
    ],
    variations: [
      "Для хрустящего варианта на две порции возьмите 120 г мягких фиников вместо фиников с изюмом. Добавьте по 10 г рубленого кешью, миндаля и тыквенных семечек. Скатайте шарики и обваляйте их в кокосовой стружке. В этом варианте есть орехи.",
    ],
  },
} satisfies Recipe<IngredientId>;

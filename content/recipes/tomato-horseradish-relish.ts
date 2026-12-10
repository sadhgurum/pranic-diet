import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "sauce",
  tags: ["raw", "no-cook", "make-ahead"],
  minutes: 15,
  photo: "khren.avif",
  ingredients: [
    { ingredient: "tomato", amount: 80, note: { en: "ripe", ru: "спелые" } },
    {
      ingredient: "horseradish",
      amount: 3,
      note: { en: "peeled", ru: "очищенный" },
    },
    { ingredient: "lemon-juice", amount: 3.5 },
    { ingredient: "honey", amount: 1 },
    { ingredient: "garlic", amount: 4 },
    { ingredient: "salt", amount: 1 },
    { ingredient: "chilli-flakes", amount: 0.1 },
  ],
  en: {
    title: "Tomato and horseradish relish",
    summary:
      "A sharp, fresh relish of raw tomatoes, horseradish and garlic. Make a big batch and keep it in the fridge.",
    steps: [
      "Cut the tomatoes into pieces and the horseradish into chunks.",
      "Put the tomatoes, horseradish and garlic through a mincer with a coarse plate, or pulse in a food processor.",
      "Stir in the lemon juice, honey, salt and chilli.",
      "Spoon into clean, sterilised jars, close and keep in the fridge.",
    ],
    tips: [
      "Ripe, flavourful tomatoes make all the difference.",
      "Grate horseradish near an open window: it is very pungent.",
    ],
  },
  ru: {
    title: "Хреновина",
    summary:
      "Острая свежая закуска из сырых помидоров, хрена и чеснока. Сделайте сразу побольше и храните в холодильнике.",
    steps: [
      "Нарежьте помидоры и хрен кусками.",
      "Пропустите помидоры, хрен и чеснок через мясорубку с крупной решеткой или порубите в блендере импульсами.",
      "Добавьте лимонный сок, мед, соль и чили, перемешайте.",
      "Разложите по чистым стерильным банкам, закройте и храните в холодильнике.",
    ],
    tips: [
      "Всё решают вкусные спелые помидоры.",
      "Хрен очень едкий, работайте с ним у открытого окна.",
    ],
  },
} satisfies Recipe<IngredientId>;

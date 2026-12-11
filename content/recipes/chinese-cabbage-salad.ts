import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "chinese-cabbage-salad.jpg",
  category: "salad",
  tags: ["no-cook"],
  minutes: 10,
  ingredients: [
    {
      ingredient: "chinese-cabbage",
      amount: 150,
      note: { en: "chopped", ru: "нарезанная" },
      substitutes: { india: "cabbage" },
    },
    {
      ingredient: "tomato",
      amount: 125,
      note: { en: "diced", ru: "кубиками" },
    },
    {
      ingredient: "green-peas",
      amount: 85,
      note: { en: "tinned, drained", ru: "консервированный" },
    },
    {
      ingredient: "yoghurt",
      amount: 39,
      note: { en: "thick, Greek-style", ru: "густой, греческий" },
    },
    { ingredient: "salt", amount: 3 },
    { ingredient: "black-pepper", amount: 0.5 },
  ],
  en: {
    title: "Cabbage salad with peas and yoghurt",
    summary:
      "Crisp Chinese cabbage, tomatoes and sweet peas in a light yoghurt dressing. A quick everyday salad.",
    steps: [
      "Chop the cabbage and dice the tomatoes.",
      "Put them in a bowl with the peas.",
      "Add the yoghurt, salt and pepper, mix well and serve.",
    ],
    tips: [
      "A spoonful of chaat masala or another spice mix instead of the pepper gives it a tangy Indian flavour.",
      "If you use white cabbage, slice it very thinly and squeeze it with the salt first to soften it.",
    ],
  },
  ru: {
    title: "Салат из капусты с горошком и йогуртом",
    summary:
      "Хрустящая пекинская капуста, помидоры и сладкий горошек в легкой йогуртовой заправке. Быстрый салат на каждый день.",
    steps: [
      "Нарежьте капусту и порежьте помидоры кубиками.",
      "Сложите их в миску и добавьте горошек.",
      "Добавьте йогурт, соль и перец, хорошо перемешайте и подавайте.",
    ],
    tips: [
      "Ложка чат-масалы или другой смеси специй вместо перца придаст салату пикантный индийский вкус.",
      "Если берете белокочанную капусту, нашинкуйте ее очень тонко и сначала помните с солью, чтобы она стала мягче.",
    ],
  },
} satisfies Recipe<IngredientId>;

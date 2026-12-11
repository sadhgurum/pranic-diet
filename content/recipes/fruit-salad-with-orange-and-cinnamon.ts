import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "fruit-salad-with-orange-and-cinnamon.jpg",
  category: "salad",
  tags: ["no-cook"],
  minutes: 15,
  ingredients: [
    {
      ingredient: "apple",
      amount: 150,
    },
    {
      ingredient: "melon",
      amount: 160,
    },
    {
      ingredient: "grapes",
      amount: 100,
    },
    {
      ingredient: "orange-juice",
      amount: 55,
    },
    {
      ingredient: "honey",
      amount: 10,
    },
    {
      ingredient: "cinnamon",
      amount: 0.15,
    },
  ],
  en: {
    title: "Fruit Salad with Orange and Cinnamon",
    summary:
      "Seasonal fruit tossed with orange juice, honey and a little cinnamon.",
    steps: [
      "Core the apple, peel and deseed the melon, and cut both into small cubes. Halve the grapes.",
      "Stir the cinnamon into the honey, then whisk in the orange juice until the dressing is smooth.",
      "Toss the fruit in the dressing and serve straight away.",
    ],
    variations: ["Use pear or another ripe seasonal fruit in place of melon."],
  },
  ru: {
    title: "Фруктовый салат с апельсином и корицей",
    summary:
      "Сезонные фрукты с заправкой из апельсинового сока, меда и щепотки корицы.",
    steps: [
      "Удалите сердцевину яблока. Очистите дыню и выньте семена. Нарежьте яблоко и дыню небольшими кубиками, а виноград разрежьте пополам.",
      "Размешайте корицу в меде, затем влейте апельсиновый сок и перемешайте до однородности.",
      "Заправьте фрукты и сразу подавайте.",
    ],
    variations: [
      "Вместо дыни подойдет груша или другой спелый сезонный фрукт.",
    ],
  },
} satisfies Recipe<IngredientId>;

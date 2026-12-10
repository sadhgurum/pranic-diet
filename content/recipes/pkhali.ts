import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "snack",
  tags: ["raw", "no-cook"],
  minutes: 10,
  photo: "balls.avif",
  ingredients: [
    { ingredient: "walnuts", amount: 40 },
    { ingredient: "coriander", amount: 16 },
    { ingredient: "spinach", amount: 80 },
    { ingredient: "lemon-juice", amount: 12 },
    { ingredient: "garlic", amount: 1 },
    { ingredient: "salt", amount: 1 },
  ],
  en: {
    title: "Pkhali",
    summary:
      "A Georgian walnut and greens pâté, bright with lemon. Ready in ten minutes and very good.",
    steps: [
      "Put everything in a food processor or mincer.",
      "Grind to a smooth, pâté-like paste. Taste and add more salt or lemon juice if needed.",
    ],
    tips: [
      "Roll into small balls and serve on spinach leaves.",
      "Or keep it in a container and spread it on crispbreads.",
    ],
  },
  ru: {
    title: "Пхали",
    summary:
      "Грузинская закуска: паштет из грецких орехов и зелени с лимоном. Готовится за десять минут, очень вкусно.",
    steps: [
      "Сложите всё в измельчитель или мясорубку.",
      "Измельчите до консистенции паштета. Попробуйте и, если нужно, добавьте соли или лимонного сока.",
    ],
    tips: [
      "Скатайте небольшие шарики и подавайте на листьях шпината.",
      "Или переложите в контейнер и намазывайте на хлебцы.",
    ],
  },
} satisfies Recipe<IngredientId>;

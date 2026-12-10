import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "sauce",
  tags: ["no-cook", "make-ahead"],
  minutes: 10,
  photo: "humus.avif",
  ingredients: [
    { ingredient: "chickpeas-cooked", amount: 44 },
    { ingredient: "lemon-juice", amount: 2.5 },
    { ingredient: "water", amount: 16 },
    { ingredient: "sesame-oil", amount: 1.5 },
    { ingredient: "coriander", amount: 2.5 },
    { ingredient: "salt", amount: 0.8 },
    { ingredient: "cumin", amount: 0.1, note: { en: "ground", ru: "молотая" } },
    { ingredient: "coriander-seeds", amount: 0.1 },
    { ingredient: "chilli-flakes", amount: 0.1 },
    { ingredient: "black-pepper", amount: 0.1 },
    { ingredient: "garlic", amount: 1.5 },
  ],
  en: {
    title: "Hummus",
    summary:
      "A smooth chickpea spread with lemon, coriander and gentle spice. A good pâté and a dish in its own right.",
    steps: [
      "Put all the ingredients in a small blender or food processor.",
      "Blend until smooth and creamy, scraping down the sides once or twice.",
      "Taste, and add a little more salt or lemon if you like.",
    ],
    tips: [
      "Canned chickpeas save the cooking. Cooked beans work too; use half the water.",
      "Use ground spices.",
      "Keeps for three days in the fridge.",
      "Chickpea flour is not a good shortcut here: the texture does not work.",
    ],
  },
  ru: {
    title: "Хумус",
    summary:
      "Нежная паста из нута с лимоном, кинзой и мягкими специями. Отличный паштет и самостоятельное блюдо.",
    steps: [
      "Сложите все ингредиенты в мельничку или небольшой блендер.",
      "Взбейте до гладкой кремовой пасты, раз-другой счищая ее со стенок.",
      "Попробуйте и при желании добавьте соли или лимона.",
    ],
    tips: [
      "Если не хочется варить нут, возьмите консервированный. Подойдет и вареная фасоль, тогда воды нужно вдвое меньше.",
      "Специи берите молотые.",
      "Хранится три дня в холодильнике.",
      "Нутовая мука здесь не подойдет: консистенция не та.",
    ],
  },
} satisfies Recipe<IngredientId>;

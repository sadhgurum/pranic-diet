import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "banana-coconut-water-smoothie.jpg",
  category: "drink",
  tags: ["raw", "no-cook"],
  minutes: 5,
  ingredients: [
    { ingredient: "banana", amount: 240 },
    { ingredient: "coconut-water", amount: 500 },
    { ingredient: "cinnamon", amount: 0.6, optional: true },
    { ingredient: "ground-cardamom", amount: 0.6, optional: true },
  ],
  en: {
    title: "Banana and coconut water smoothie",
    summary:
      "A light, naturally sweet smoothie of banana and coconut water, with a hint of cinnamon and cardamom if you like. Refreshing after exercise or on a hot day.",
    steps: [
      "Peel the bananas and break them into pieces.",
      "Blend them with the coconut water and the spices, if using, until smooth.",
      "Pour into glasses and drink straight away.",
    ],
  },
  ru: {
    title: "Смузи из банана и кокосовой воды",
    summary:
      "Легкий, естественно сладкий смузи из банана и кокосовой воды, по желанию с корицей и кардамоном. Освежает после тренировки или в жару.",
    steps: [
      "Очистите бананы и разломите на кусочки.",
      "Взбейте их в блендере с кокосовой водой и, если используете, специями до однородности.",
      "Разлейте по стаканам и сразу пейте.",
    ],
  },
} satisfies Recipe<IngredientId>;

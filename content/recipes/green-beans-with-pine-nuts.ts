import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "side",
  tags: ["one-pot"],
  minutes: 10,
  photo: "beans.jpg",
  ingredients: [
    { ingredient: "ghee", amount: 33 },
    {
      ingredient: "green-beans",
      amount: 500,
      note: { en: "trimmed", ru: "без хвостиков" },
    },
    {
      ingredient: "pine-nuts",
      amount: 38,
      substitutes: { india: "cashews" },
    },
    { ingredient: "salt", suggestedAmount: 2 },
  ],
  en: {
    title: "Green beans with pine nuts",
    summary:
      "The shortest recipe here: green beans fried in ghee with pine nuts. Ready in ten minutes.",
    steps: [
      "Warm the ghee in a large frying pan and add the green beans.",
      "Fry, stirring often, for 5 to 7 minutes, until bright green and just tender.",
      "Add the pine nuts and fry for another minute or two, until lightly golden. Season with salt.",
    ],
  },
  ru: {
    title: "Фасоль с орешками",
    summary:
      "Самый короткий рецепт: стручковая фасоль, обжаренная в топленом масле с кедровыми орехами. Готово за десять минут.",
    steps: [
      "Разогрейте топленое масло в большой сковороде и выложите фасоль.",
      "Обжаривайте, часто помешивая, 5–7 минут, пока фасоль не станет ярко-зеленой и мягкой, но хрустящей.",
      "Добавьте кедровые орехи и жарьте еще минуту-две, пока они не зазолотятся. Посолите по вкусу.",
    ],
  },
} satisfies Recipe<IngredientId>;

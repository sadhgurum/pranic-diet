import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "snack",
  tags: [],
  minutes: 20,
  ingredients: [
    {
      ingredient: "poha",
      amount: 20,
    },
    {
      ingredient: "jaggery",
      amount: 15,
    },
    {
      ingredient: "water",
      amount: 20,
    },
    {
      ingredient: "raisins",
      amount: 10,
    },
    {
      ingredient: "cashews",
      amount: 10,
    },
    {
      ingredient: "fresh-coconut",
      amount: 6,
    },
    {
      ingredient: "ground-cardamom",
      amount: 0.3,
    },
    {
      ingredient: "sunflower-oil",
      amount: 5,
    },
  ],
  en: {
    title: "Sweet Poha with Jaggery and Cashews",
    summary:
      "A sweet snack of flattened rice with jaggery, coconut and cardamom.",
    steps: [
      "Rinse the poha in a sieve and let it drain. Leave it to soften for about 10 minutes, or follow the packet instructions.",
      "Warm the jaggery with the water in a small saucepan, stirring until dissolved. Off the heat, stir the softened poha into the syrup.",
      "Toast the cashews in the oil until lightly golden. Stir in the raisins and take the pan off the heat.",
      "Fold the cashews, raisins, grated coconut and cardamom into the poha.",
    ],
  },
  ru: {
    title: "Сладкая поха с джаггери и кешью",
    summary: "Сладкие рисовые хлопья с джаггери, кокосом и кардамоном.",
    steps: [
      "Промойте поху в сите и дайте воде стечь. Оставьте примерно на 10 минут, чтобы хлопья размягчились, или следуйте инструкции на упаковке.",
      "Нагрейте джаггери с водой в небольшом сотейнике и помешивайте, пока сахар не растворится. Снимите с огня и смешайте сироп с размягченной похой.",
      "Обжарьте кешью в масле до легкого золотистого цвета. Добавьте изюм и снимите сковороду с огня.",
      "Аккуратно смешайте поху с кешью, изюмом, тертым кокосом и кардамоном.",
    ],
  },
} satisfies Recipe<IngredientId>;

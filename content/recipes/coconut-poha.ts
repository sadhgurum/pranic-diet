import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "coconut-poha.jpg",
  category: "side",
  tags: [],
  minutes: 20,
  ingredients: [
    {
      ingredient: "poha",
      amount: 20,
    },
    {
      ingredient: "cashews",
      amount: 20,
    },
    {
      ingredient: "fresh-coconut",
      amount: 12,
    },
    {
      ingredient: "sunflower-oil",
      amount: 8,
    },
    {
      ingredient: "ginger",
      amount: 4,
    },
    {
      ingredient: "chilli-flakes",
      amount: 0.4,
    },
    {
      ingredient: "mustard-seeds",
      amount: 1,
    },
    {
      ingredient: "urad-dal",
      amount: 5,
      optional: true,
    },
    {
      ingredient: "curry-leaves",
      amount: 1,
      optional: true,
    },
    {
      ingredient: "salt",
      suggestedAmount: 0.5,
    },
  ],
  en: {
    title: "Coconut Poha",
    summary:
      "Flattened rice with toasted coconut, cashews, ginger and dried red chilli.",
    steps: [
      "Rinse the poha in a sieve and let it drain. Leave it to soften for about 10 minutes, or follow the packet instructions.",
      "Heat the oil in a frying pan and let the mustard seeds pop. Lower the heat and fry the urad dal until golden, if using.",
      "Add the curry leaves, if using, then stir in grated ginger and dried red chilli flakes. Add the cashews and grated coconut and stir until lightly golden.",
      "Fold in the softened poha and salt. Warm over low heat and serve.",
    ],
  },
  ru: {
    title: "Поха с кокосом",
    summary:
      "Рисовые хлопья с поджаренным кокосом, кешью, имбирем и сушеным красным чили.",
    steps: [
      "Промойте поху в сите и дайте воде стечь. Оставьте примерно на 10 минут, чтобы хлопья размягчились, или следуйте инструкции на упаковке.",
      "Разогрейте масло на сковороде и дождитесь, когда зерна горчицы начнут потрескивать. Убавьте огонь и обжарьте урад-дал до золотистого цвета, если используете.",
      "Добавьте листья карри, если используете, затем тертый имбирь и хлопья сушеного красного чили. Всыпьте кешью и тертый кокос и обжарьте, помешивая, до легкого золотистого цвета.",
      "Добавьте размягченную поху, посолите и аккуратно перемешайте. Прогрейте на слабом огне и подавайте.",
    ],
  },
} satisfies Recipe<IngredientId>;

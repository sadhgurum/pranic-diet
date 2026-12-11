import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "side",
  tags: [],
  minutes: 20,
  ingredients: [
    {
      ingredient: "poha",
      amount: 26,
    },
    {
      ingredient: "lemon-juice",
      amount: 12,
    },
    {
      ingredient: "peanuts",
      amount: 15,
    },
    {
      ingredient: "coriander",
      amount: 5,
    },
    {
      ingredient: "sunflower-oil",
      amount: 6,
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
      ingredient: "turmeric",
      amount: 0.4,
    },
    {
      ingredient: "curry-leaves",
      amount: 1,
      optional: true,
    },
    {
      ingredient: "salt",
    },
    {
      ingredient: "black-pepper",
    },
  ],
  en: {
    title: "Lemon Poha",
    summary:
      "Soft flattened rice with lemon, golden turmeric and crunchy peanuts.",
    steps: [
      "Rinse the poha in a sieve and let it drain. Leave it to soften for about 10 minutes, or follow the packet instructions.",
      "Toast the peanuts in a dry pan until golden and set them aside. Heat the oil in the same pan and let the mustard seeds pop. Lower the heat and fry the urad dal until golden, if using.",
      "Stir in the turmeric and curry leaves, if using, then add the softened poha. Toss gently over low heat until warm throughout.",
      "Take the pan off the heat. Stir in the lemon juice, salt, black pepper and chopped coriander. Add the toasted peanuts just before serving so they stay crisp.",
    ],
  },
  ru: {
    title: "Лимонная поха",
    summary:
      "Мягкие рисовые хлопья с лимонным соком, куркумой и хрустящим арахисом.",
    steps: [
      "Промойте поху в сите и дайте воде стечь. Оставьте примерно на 10 минут, чтобы хлопья размягчились, или следуйте инструкции на упаковке.",
      "Поджарьте арахис на сухой сковороде до золотистого цвета и отложите. Разогрейте масло на той же сковороде и дождитесь, когда зерна горчицы начнут потрескивать. Убавьте огонь и поджарьте урад-дал до золотистого цвета, если используете.",
      "Добавьте куркуму, листья карри, если используете, и размягченную поху. Аккуратно перемешайте и прогрейте на слабом огне.",
      "Снимите с огня. Добавьте лимонный сок, соль, черный перец и рубленую кинзу. Посыпьте поджаренным арахисом перед самой подачей, чтобы он остался хрустящим.",
    ],
  },
} satisfies Recipe<IngredientId>;

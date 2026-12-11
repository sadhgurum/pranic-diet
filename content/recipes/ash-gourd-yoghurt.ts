import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "side",
  tags: [],
  minutes: 15,
  ingredients: [
    {
      ingredient: "ash-gourd",
      amount: 120,
      substitutes: {
        europe: "cucumber",
        russia: "cucumber",
      },
    },
    {
      ingredient: "yoghurt",
      amount: 120,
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
    title: "Ash Gourd and Yoghurt",
    summary:
      "A cool yoghurt side with grated ash gourd or cucumber and a fragrant mustard seed seasoning.",
    steps: [
      "Peel and deseed the ash gourd. Finely grate it and squeeze out the excess liquid. If using cucumber, grate and drain it the same way.",
      "Heat the oil over medium heat. Add the mustard seeds and let them pop. Lower the heat, stir in the urad dal, if using, and cook until golden. Add the curry leaves, if using, and take the pan off the heat once they sizzle.",
      "Let the seasoning cool slightly. Stir it into the yoghurt with the grated vegetable, chopped coriander, salt and pepper.",
    ],
  },
  ru: {
    title: "Восковая тыква с йогуртом",
    summary:
      "Освежающая закуска из тертой восковой тыквы или огурца с йогуртом и ароматной горчичной заправкой.",
    steps: [
      "Очистите восковую тыкву и удалите семена. Мелко натрите и отожмите лишний сок. Если используете огурец, натрите и отожмите его так же.",
      "Разогрейте масло на среднем огне. Добавьте зерна горчицы и дождитесь, когда они начнут потрескивать. Убавьте огонь и обжарьте урад-дал до золотистого цвета, если используете. Добавьте листья карри, если используете, и снимите с огня, как только они зашипят.",
      "Дайте заправке немного остыть. Смешайте ее с йогуртом, тертой тыквой или огурцом и рубленой кинзой. Посолите и поперчите.",
    ],
  },
} satisfies Recipe<IngredientId>;

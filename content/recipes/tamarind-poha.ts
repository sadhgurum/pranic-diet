import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "side",
  tags: [],
  minutes: 25,
  ingredients: [
    {
      ingredient: "poha",
      amount: 26,
    },
    {
      ingredient: "tamarind-pulp",
      amount: 8,
    },
    {
      ingredient: "water",
      amount: 60,
    },
    {
      ingredient: "fresh-coconut",
      amount: 10,
    },
    {
      ingredient: "coriander",
      amount: 5,
    },
    {
      ingredient: "peanuts",
      amount: 15,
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
    title: "Tamarind Poha",
    summary:
      "Soft flattened rice with tangy tamarind, grated coconut and toasted peanuts.",
    steps: [
      "Rinse the poha in a sieve and let it drain. Leave it to soften for about 10 minutes, or follow the packet instructions.",
      "Soften the tamarind pulp in hot water. Mash it with a spoon, then strain, pressing the pulp through a sieve and discarding any fibres.",
      "Toast the peanuts in a dry pan and set aside. Prepare the seasoning in the same pan.",
      "Heat the oil over medium heat. Add the mustard seeds and let them pop. Lower the heat, stir in the urad dal, if using, and cook until golden. Add the curry leaves, if using, and take the pan off the heat once they sizzle.",
      "Return the pan to low heat. Pour in the tamarind liquid and simmer until reduced by about half. Fold in the softened poha and grated coconut. Warm through, adding a splash of water if the mixture looks dry.",
      "Season with salt and black pepper. Top with chopped coriander and toasted peanuts.",
    ],
  },
  ru: {
    title: "Поха с тамариндом",
    summary:
      "Мягкие рисовые хлопья с кислинкой тамаринда, тертым кокосом и поджаренным арахисом.",
    steps: [
      "Промойте поху в сите и дайте воде стечь. Оставьте примерно на 10 минут, чтобы хлопья размягчились, или следуйте инструкции на упаковке.",
      "Залейте мякоть тамаринда горячей водой и дайте ей размягчиться. Разомните ложкой и протрите через сито, удаляя волокна.",
      "Поджарьте арахис на сухой сковороде и отложите. На той же сковороде приготовьте заправку.",
      "Разогрейте масло на среднем огне. Добавьте зерна горчицы и дождитесь, когда они начнут потрескивать. Убавьте огонь и обжарьте урад-дал до золотистого цвета, если используете. Добавьте листья карри, если используете, и снимите с огня, как только они зашипят.",
      "Верните сковороду на слабый огонь. Влейте тамаринд и уварите жидкость примерно наполовину. Добавьте размягченную поху и тертый кокос. Прогрейте, а если смесь суховата, влейте немного воды.",
      "Посолите, поперчите и посыпьте рубленой кинзой и поджаренным арахисом.",
    ],
  },
} satisfies Recipe<IngredientId>;

import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "breakfast",
  photo: "vegetable-upma.jpg",
  tags: ["one-pot"],
  minutes: 25,
  ingredients: [
    {
      ingredient: "olive-oil",
      amount: 18,
    },
    {
      ingredient: "chana-dal",
      amount: 1.6,
      substitutes: {
        europe: "red-lentils",
        russia: "red-lentils",
      },
    },
    {
      ingredient: "mustard-seeds",
      amount: 1.8,
    },
    {
      ingredient: "carrot",
      amount: 65,
    },
    {
      ingredient: "tomato",
      amount: 180,
    },
    {
      ingredient: "water",
      amount: 160,
    },
    {
      ingredient: "salt",
      suggestedAmount: 2,
    },
    {
      ingredient: "curry-leaves",
      amount: 1,
      optional: true,
    },
    {
      ingredient: "semolina",
      amount: 75,
    },
    {
      ingredient: "coriander",
      amount: 5,
    },
  ],
  en: {
    title: "Vegetable Upma",
    summary:
      "A warm semolina breakfast with carrots, tomatoes, curry leaves and a mustard seed tempering.",
    steps: [
      "Heat the oil in a saucepan. Fry the split chickpeas or red lentils until golden, then add the mustard seeds and let them pop.",
      "Stir in the chopped carrots and tomatoes. Cook over medium heat for about 6 minutes, stirring now and then.",
      "Add the water, salt and sliced curry leaves, if using. Bring to the boil. Sprinkle in the semolina in a thin stream, stirring to prevent lumps.",
      "Turn the heat down and cook for about 8 minutes, stirring often. Add a splash of hot water if the upma becomes too thick. Serve topped with chopped coriander.",
    ],
  },
  ru: {
    title: "Овощная упма",
    summary:
      "Теплый завтрак из манной крупы с морковью, помидорами, листьями карри и обжаренными зернами горчицы.",
    steps: [
      "Разогрейте масло в кастрюле. Обжарьте колотый нут или красную чечевицу до золотистого цвета, добавьте зерна горчицы и дождитесь, когда они начнут потрескивать.",
      "Добавьте нарезанную морковь и помидоры. Готовьте на среднем огне около 6 минут, время от времени помешивая.",
      "Влейте воду, добавьте соль и нарезанные листья карри, если используете. Доведите до кипения и тонкой струйкой всыпьте манную крупу, постоянно помешивая.",
      "Убавьте огонь и варите около 8 минут, часто помешивая. Если упма слишком густая, влейте немного горячей воды. Перед подачей посыпьте рубленой кинзой.",
    ],
  },
} satisfies Recipe<IngredientId>;

import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "neem-and-turmeric-balls.jpg",
  category: "snack",
  tags: ["raw", "no-cook"],
  minutes: 10,
  ingredients: [
    {
      ingredient: "neem",
      amount: 4,
      note: { en: "tender fresh leaves", ru: "молодые свежие листья" },
    },
    { ingredient: "turmeric", amount: 4 },
    { ingredient: "water", amount: 3 },
  ],
  en: {
    title: "Neem and turmeric balls",
    summary:
      "Two small balls, one of neem paste and one of turmeric, taken first thing in the morning on an empty stomach. A simple traditional practice from India.",
    steps: [
      "Rinse the neem leaves and grind them to a fine paste with a few drops of the water, using a mortar or a small grinder.",
      "Roll the paste into balls about the size of a hazelnut, one per person.",
      "Mix the turmeric with just enough of the remaining water to make a stiff paste, and roll it into balls of the same size.",
      "In the morning, before eating anything, swallow one neem ball and one turmeric ball with a glass of water.",
    ],
    tips: [
      "Neem is very bitter. Start with smaller balls and make them larger as you get used to it.",
      "You can make a few days' worth at once and keep the balls in a closed jar in the fridge.",
    ],
  },
  ru: {
    title: "Шарики из нима и куркумы",
    summary:
      "Два маленьких шарика, из пасты нима и из куркумы, которые принимают утром натощак. Простая традиционная индийская практика.",
    steps: [
      "Промойте листья нима и разотрите их в ступке или маленьком измельчителе в мелкую пасту, добавив несколько капель воды.",
      "Скатайте из пасты шарики размером с лесной орех, по одному на человека.",
      "Смешайте куркуму с оставшейся водой, чтобы получилась густая паста, и скатайте шарики того же размера.",
      "Утром, до еды, проглотите один шарик нима и один шарик куркумы, запивая стаканом воды.",
    ],
    tips: [
      "Ним очень горький. Начните с шариков поменьше и постепенно увеличивайте их, когда привыкнете.",
      "Можно приготовить шарики сразу на несколько дней и хранить в закрытой банке в холодильнике.",
    ],
  },
} satisfies Recipe<IngredientId>;

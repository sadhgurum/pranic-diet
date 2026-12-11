import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "carrot-mung-sprout-salad.jpg",
  category: "salad",
  tags: ["sprouts"],
  minutes: 20,
  ingredients: [
    {
      ingredient: "carrot",
      amount: 100,
    },
    {
      ingredient: "bell-pepper",
      amount: 60,
    },
    {
      ingredient: "mung-sprouts",
      amount: 80,
    },
    {
      ingredient: "fresh-coconut",
      amount: 20,
      substitutes: {
        europe: "desiccated-coconut",
        russia: "desiccated-coconut",
      },
    },
    {
      ingredient: "ginger",
      amount: 3,
    },
    {
      ingredient: "lime-juice",
      amount: 15,
    },
    {
      ingredient: "coriander",
      amount: 5,
    },
    {
      ingredient: "curry-leaves",
      amount: 1,
      optional: true,
    },
    {
      ingredient: "salt",
      suggestedAmount: 2,
    },
    {
      ingredient: "black-pepper",
      suggestedAmount: 0.3,
    },
  ],
  en: {
    title: "Carrot and Mung Sprout Salad",
    summary:
      "Grated carrot and sweet pepper with tender mung sprouts, coconut and lime.",
    steps: [
      "Boil the mung sprouts until tender and steaming hot throughout. Drain well and leave to cool.",
      "Peel and grate the carrot and ginger. Dice the sweet pepper and chop the coriander. Finely slice the curry leaves, if using.",
      "Toss the vegetables and sprouts with the coconut, ginger, herbs and lime juice. Season with salt and black pepper.",
    ],
    variations: [
      "For a warm mustard dressing, pop mustard seeds in a little hot oil. Add the curry leaves, if using, and let them sizzle briefly. Toss the salad with the dressing and use lemon juice in place of lime.",
    ],
  },
  ru: {
    title: "Салат из моркови и пророщенного маша",
    summary:
      "Тертая морковь и сладкий перец с нежными проростками маша, кокосом и лаймом.",
    steps: [
      "Отварите проростки маша до мягкости, чтобы они полностью прогрелись. Откиньте на сито и дайте остыть.",
      "Очистите и натрите морковь и имбирь. Нарежьте сладкий перец кубиками и порубите кинзу. По желанию тонко нарежьте листья карри.",
      "Смешайте овощи и проростки с кокосом, имбирем, зеленью и соком лайма. Посолите и поперчите.",
    ],
    variations: [
      "Для теплой заправки прогрейте зерна горчицы в небольшом количестве масла до потрескивания. По желанию добавьте листья карри и слегка обжарьте. Заправьте салат и замените сок лайма лимонным.",
    ],
  },
} satisfies Recipe<IngredientId>;

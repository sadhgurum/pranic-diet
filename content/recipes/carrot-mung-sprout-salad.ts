import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "salad",
  tags: ["sprouts"],
  minutes: 20,
  ingredients: [
    {
      ingredient: "carrot",
      amount: 80,
    },
    {
      ingredient: "bell-pepper",
      amount: 30,
    },
    {
      ingredient: "mung-sprouts",
      amount: 60,
    },
    {
      ingredient: "ginger",
      amount: 3,
    },
    {
      ingredient: "lemon-juice",
      amount: 12,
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
    title: "Carrot and Mung Sprout Salad",
    summary:
      "Grated carrot and sweet pepper with tender mung sprouts, lemon and ginger.",
    steps: [
      "Boil the mung sprouts until tender and steaming hot throughout. Drain well and leave to cool.",
      "Peel and grate the carrot and ginger. Dice the sweet pepper and chop the coriander.",
      "Heat the oil over medium heat. Add the mustard seeds and let them pop. Lower the heat, stir in the urad dal, if using, and cook until golden. Add the curry leaves, if using, and take the pan off the heat once they sizzle.",
      "Toss the carrot, sprouts and pepper with the ginger, lemon juice and mustard seed seasoning. Add salt and black pepper to taste, then finish with the coriander.",
    ],
  },
  ru: {
    title: "Салат из моркови и пророщенного маша",
    summary:
      "Тертая морковь, сладкий перец и нежные проростки маша с лимоном и имбирем.",
    steps: [
      "Отварите проростки маша до мягкости, чтобы они полностью прогрелись. Откиньте на сито и дайте остыть.",
      "Очистите и натрите морковь и имбирь. Нарежьте сладкий перец кубиками и порубите кинзу.",
      "Разогрейте масло на среднем огне. Добавьте зерна горчицы и дождитесь, когда они начнут потрескивать. Убавьте огонь и обжарьте урад-дал до золотистого цвета, если используете. Добавьте листья карри, если используете, и снимите с огня, как только они зашипят.",
      "Смешайте морковь, проростки и сладкий перец с имбирем, лимонным соком и горчичной заправкой. Посолите, поперчите и посыпьте кинзой.",
    ],
  },
} satisfies Recipe<IngredientId>;

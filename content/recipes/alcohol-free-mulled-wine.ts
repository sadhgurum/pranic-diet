import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "alcohol-free-mulled-wine.jpg",
  category: "drink",
  tags: ["one-pot"],
  minutes: 25,
  ingredients: [
    { ingredient: "water", amount: 500 },
    { ingredient: "hibiscus", amount: 10 },
    {
      ingredient: "jaggery",
      amount: 47,
      substitutes: { europe: "cane-sugar", russia: "cane-sugar" },
    },
    { ingredient: "cinnamon-stick", amount: 6 },
    { ingredient: "cardamom", amount: 0.7 },
    { ingredient: "star-anise", amount: 1 },
  ],
  en: {
    title: "Alcohol-free mulled wine",
    summary:
      "A deep red, spiced hibiscus drink that tastes and smells like mulled wine, without the wine. Just right for a cosy evening with family.",
    steps: [
      "Bring the water to the boil in a pot.",
      "Add the hibiscus, jaggery, cinnamon, cardamom and star anise.",
      "Keep it at a gentle simmer for 15 to 20 minutes.",
      "Turn off the heat and let it stand for a few minutes, until it is cool enough to drink. Strain into cups.",
    ],
    tips: [
      "Lightly crush the cardamom pods before adding them for a stronger aroma.",
    ],
    variations: [
      "A few slices of orange or apple in the pot make it even more like the real thing.",
    ],
  },
  ru: {
    title: "Безалкогольный глинтвейн",
    summary:
      "Темно-красный пряный напиток из каркаде, который по вкусу и аромату напоминает глинтвейн, только без вина. Как раз для уютного семейного вечера.",
    steps: [
      "Доведите воду до кипения в кастрюле.",
      "Добавьте каркаде, джаггери, корицу, кардамон и бадьян.",
      "Держите на слабом огне 15–20 минут, чтобы напиток едва кипел.",
      "Выключите огонь и дайте постоять несколько минут, пока напиток не остынет настолько, чтобы его можно было пить. Процедите в чашки.",
    ],
    tips: ["Слегка раздавите коробочки кардамона, чтобы аромат был ярче."],
    variations: [
      "Несколько долек апельсина или яблока в кастрюле сделают вкус еще ближе к настоящему глинтвейну.",
    ],
  },
} satisfies Recipe<IngredientId>;

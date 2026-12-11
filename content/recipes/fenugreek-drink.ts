import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "drink",
  tags: ["one-pot"],
  minutes: 20,
  photo: "fenugreek.jpg",
  ingredients: [
    { ingredient: "boiling-water", amount: 500 },
    { ingredient: "fenugreek", amount: 11 },
    { ingredient: "honey", suggestedAmount: 10 },
  ],
  en: {
    title: "Fenugreek drink",
    summary:
      "A golden, nutty infusion of fenugreek seeds sweetened with honey. Warming and pleasantly aromatic.",
    steps: [
      "Put the fenugreek seeds in a pan with the boiling water and simmer for 15 minutes.",
      "Strain and leave to cool a little.",
      "Stir in honey to taste.",
    ],
    tips: [
      "Quicker still: pour a cup of boiling water over a teaspoon of seeds and leave for 5 minutes. The same seeds can be brewed two or three times.",
      "Drink a whole pot and you may smell of fenugreek for a few days. Luckily the aroma is a pleasant one.",
    ],
  },
  ru: {
    title: "Напиток из пажитника",
    summary:
      "Золотистый отвар семян пажитника с медом, с ореховой ноткой. Согревает и приятно пахнет.",
    steps: [
      "Залейте семена пажитника кипятком и варите 15 минут.",
      "Процедите и дайте немного остыть.",
      "Добавьте мед по вкусу.",
    ],
    tips: [
      "Можно вообще не варить: залейте чайную ложку семян стаканом кипятка, через 5 минут напиток готов. Семена можно заваривать два-три раза.",
      "Если выпить всю кастрюлю, пару дней будете пахнуть пажитником. Благо аромат приятный.",
    ],
  },
} satisfies Recipe<IngredientId>;

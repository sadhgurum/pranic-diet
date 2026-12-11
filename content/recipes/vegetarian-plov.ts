import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "vegetarian-plov.jpg",
  category: "main",
  tags: ["one-pot"],
  minutes: 30,
  ingredients: [
    { ingredient: "dried-apricots", amount: 16 },
    { ingredient: "basmati-rice", amount: 205 },
    { ingredient: "ghee", amount: 21 },
    { ingredient: "cashews", amount: 16 },
    { ingredient: "cumin", amount: 1 },
    {
      ingredient: "onion",
      amount: 80,
      note: { en: "sliced", ru: "полукольцами" },
    },
    {
      ingredient: "carrot",
      amount: 80,
      note: { en: "cut into strips", ru: "соломкой" },
    },
    { ingredient: "raisins", amount: 16 },
    { ingredient: "boiling-water", amount: 540 },
    { ingredient: "barberry", amount: 1, optional: true },
    { ingredient: "paprika", amount: 0.6 },
    { ingredient: "turmeric", amount: 0.3 },
    { ingredient: "salt", amount: 5 },
    {
      ingredient: "garlic",
      amount: 25,
      note: { en: "whole cloves, unpeeled", ru: "целые зубчики в шелухе" },
    },
    {
      ingredient: "parsley",
      amount: 22,
      note: { en: "chopped", ru: "рубленая" },
      substitutes: { india: "coriander" },
    },
  ],
  en: {
    title: "Vegetarian plov",
    summary:
      "Golden rice with carrot, onion, cashews and dried fruit, cooked in one pot. A filling meal on its own.",
    steps: [
      "Cover the dried apricots with hot water from the kettle and set aside. Rinse the rice until the water runs clear.",
      "Warm the ghee in a heavy pot and fry the cashews until golden, then add the cumin for a few seconds.",
      "Add the onion and carrot and fry until soft, about 7 minutes. Stir in the raisins.",
      "Add the rice, boiling water, barberries, if using, paprika, turmeric, salt and garlic. Cover and cook on a low heat for 15 minutes. Don't lift the lid or stir.",
      "Drain and chop the apricots, then fork them through the plov with the parsley.",
    ],
    tips: [
      "Apricots cooked with the rice turn it mushy, so add them at the end.",
      "Half a teaspoon of dried safflower petals adds colour if you have some.",
      "Rice is mostly starch, so serve plov with plenty of vegetables or a salad.",
    ],
  },
  ru: {
    title: "Вега-плов",
    summary:
      "Золотистый рис с морковью, луком, кешью и сухофруктами в одной кастрюле. Сытное самостоятельное блюдо.",
    steps: [
      "Залейте курагу кипятком из чайника и отставьте. Промойте рис до прозрачной воды.",
      "Разогрейте топленое масло в казане или толстостенной кастрюле и обжарьте кешью до золотистого цвета, затем добавьте зиру на несколько секунд.",
      "Добавьте лук и морковь и обжаривайте до мягкости, около 7 минут. Вмешайте изюм.",
      "Всыпьте рис, залейте кипятком, добавьте барбарис, если используете, паприку, куркуму, соль и чеснок. Варите под крышкой на тихом огне 15 минут, не открывая крышку и не помешивая.",
      "Слейте воду с кураги, нарежьте ее и вмешайте в плов вместе с петрушкой.",
    ],
    tips: [
      "Если варить курагу вместе с рисом, он превратится в кашу, поэтому добавляйте ее в конце.",
      "Если есть сушеный сафлор, добавьте 0,5 ч. л. для цвета.",
      "Рис — это в основном крахмал, поэтому подавайте плов с овощами или салатом.",
    ],
  },
} satisfies Recipe<IngredientId>;

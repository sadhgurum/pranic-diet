import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "fragrant-rice.jpg",
  category: "side",
  tags: ["one-pot"],
  minutes: 20,
  ingredients: [
    { ingredient: "basmati-rice", amount: 145 },
    { ingredient: "ghee", amount: 15 },
    { ingredient: "cashews", amount: 12 },
    { ingredient: "cumin", amount: 1.5 },
    { ingredient: "boiling-water", amount: 385 },
    { ingredient: "cinnamon", amount: 1 },
    { ingredient: "nutmeg", amount: 1 },
    { ingredient: "salt", amount: 3.5 },
    { ingredient: "sugar", amount: 1.5 },
    {
      ingredient: "parsley",
      amount: 15,
      note: { en: "chopped", ru: "рубленая" },
      substitutes: { india: "coriander" },
    },
  ],
  en: {
    title: "Fragrant rice",
    summary:
      "Basmati rice with toasted cashews, cumin, cinnamon and nutmeg. An easy side that cooks without any stirring.",
    steps: [
      "Rinse the rice until the water runs clear.",
      "Warm the ghee in a pot and fry the cashews until golden, then add the cumin for a few seconds.",
      "Add the rice, boiling water, cinnamon, nutmeg, salt and sugar. Cover and cook on a low heat for 15 minutes. Don't lift the lid or stir.",
      "Fork through the parsley before serving.",
    ],
    tips: ["Jasmine rice works just as well. Use white rice, not parboiled."],
  },
  ru: {
    title: "Ароматный рис",
    summary:
      "Рис басмати с обжаренными кешью, зирой, корицей и мускатным орехом. Простой гарнир, который варится без вашего участия.",
    steps: [
      "Промойте рис до прозрачной воды.",
      "Разогрейте в кастрюле топленое масло и обжарьте кешью до золотистого цвета, затем добавьте зиру на несколько секунд.",
      "Всыпьте рис, залейте кипятком, добавьте корицу, мускатный орех, соль и сахар. Варите под крышкой на тихом огне 15 минут, не открывая крышку и не помешивая.",
      "Перед подачей вмешайте петрушку.",
    ],
    tips: ["Подойдет и рис «Жасмин». Берите непропаренный рис."],
  },
} satisfies Recipe<IngredientId>;

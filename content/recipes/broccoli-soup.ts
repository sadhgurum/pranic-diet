import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "soup",
  tags: ["one-pot"],
  minutes: 15,
  photo: "broccoli.avif",
  ingredients: [
    { ingredient: "ghee", amount: 13 },
    { ingredient: "cinnamon-stick", amount: 3 },
    { ingredient: "cashews", amount: 30 },
    { ingredient: "mustard-seeds", amount: 1.5 },
    { ingredient: "cumin", amount: 1 },
    {
      ingredient: "broccoli",
      amount: 400,
      note: { en: "chopped", ru: "нарезанная" },
    },
    { ingredient: "boiling-water", amount: 400 },
    { ingredient: "salt", amount: 4 },
    { ingredient: "cream", amount: 30 },
    { ingredient: "garlic", amount: 5 },
    { ingredient: "ground-cardamom", amount: 0.3 },
    { ingredient: "ground-ginger", amount: 0.3 },
    { ingredient: "black-pepper", amount: 0.3 },
  ],
  en: {
    title: "Cream of broccoli soup",
    summary:
      "A smooth green soup thickened with toasted cashews. Quick, mild and warming.",
    steps: [
      "Warm the ghee in a pot and fry the cinnamon stick, cashews and mustard seeds until the nuts turn golden. Add the cumin for a few seconds.",
      "Add the broccoli and pour in enough boiling water to just cover it. Simmer for 5 to 7 minutes, until tender.",
      "Take out the cinnamon stick. Add the salt and blend the soup until smooth.",
      "Add the cream, garlic, cardamom, ginger and pepper, blend again briefly and bring just to the boil.",
    ],
  },
  ru: {
    title: "Суп-пюре из брокколи",
    summary:
      "Нежный зеленый суп, который загущают обжаренные кешью. Быстрый, мягкий и согревающий.",
    steps: [
      "Разогрейте в кастрюле топленое масло и обжарьте палочку корицы, кешью и горчицу, пока орехи не зазолотятся. Добавьте зиру на несколько секунд.",
      "Положите брокколи и залейте кипятком так, чтобы он только покрыл капусту. Варите 5–7 минут до мягкости.",
      "Выньте палочку корицы. Посолите и пюрируйте суп блендером.",
      "Добавьте сливки, чеснок, кардамон, имбирь и перец, еще раз коротко взбейте и доведите до кипения.",
    ],
  },
} satisfies Recipe<IngredientId>;

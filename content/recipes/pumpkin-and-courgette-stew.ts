import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "pumpkin-and-courgette-stew.jpg",
  category: "main",
  tags: ["one-pot"],
  minutes: 25,
  ingredients: [
    { ingredient: "ghee", amount: 18 },
    { ingredient: "cashews", amount: 21 },
    { ingredient: "coriander-seeds", amount: 1.5 },
    { ingredient: "cumin", amount: 0.7 },
    { ingredient: "turmeric", amount: 0.8 },
    {
      ingredient: "pumpkin",
      amount: 280,
      note: {
        en: "peeled, in large chunks",
        ru: "очищенная, крупными кусками",
      },
    },
    {
      ingredient: "carrot",
      amount: 28,
      note: { en: "in large chunks", ru: "крупными кусками" },
    },
    {
      ingredient: "courgette",
      amount: 280,
      note: { en: "in large chunks", ru: "крупными кусками" },
    },
    {
      ingredient: "coriander",
      amount: 10,
      note: { en: "chopped", ru: "рубленая" },
    },
    { ingredient: "garlic", amount: 3.5 },
    { ingredient: "salt", amount: 4 },
    {
      ingredient: "feta-cheese",
      amount: 60,
      optional: true,
      substitutes: { india: "paneer" },
    },
  ],
  en: {
    title: "Pumpkin and courgette stew",
    summary:
      "Soft chunks of pumpkin, carrot and courgette stewed with cashews and warm spices. Satisfying on its own.",
    steps: [
      "Warm the ghee in a deep frying pan or heavy pot and fry the cashews, ground coriander, cumin and turmeric for a few seconds.",
      "Add the pumpkin and carrot and fry for 5 minutes, stirring now and then.",
      "Add the courgette. Cover and cook on a low heat for 10 to 12 minutes, until everything is tender.",
      "Stir in the fresh coriander, garlic and salt. Serve with crumbled feta on each plate, if you like.",
    ],
    tips: [
      "Use cinnamon instead of turmeric for a warmer taste.",
      "Parsley works instead of coriander, and a pinch of asafoetida instead of garlic.",
    ],
  },
  ru: {
    title: "Тушеные овощи с тыквой и кабачком",
    summary:
      "Мягкие кусочки тыквы, моркови и кабачка, тушеные с кешью и теплыми специями. Сытно и без гарнира.",
    steps: [
      "Разогрейте топленое масло в глубокой сковороде или казане и обжарьте кешью, молотый кориандр, зиру и куркуму несколько секунд.",
      "Добавьте тыкву и морковь и обжаривайте 5 минут, иногда помешивая.",
      "Добавьте кабачок. Накройте крышкой и тушите на тихом огне 10–12 минут, пока овощи не станут мягкими.",
      "Вмешайте кинзу, чеснок и соль. По желанию подавайте с брынзой, разложив ее по тарелкам.",
    ],
    tips: [
      "Замените куркуму корицей, и блюдо получится «потеплее».",
      "Вместо кинзы подойдет петрушка, а вместо чеснока — щепотка асафетиды.",
    ],
  },
} satisfies Recipe<IngredientId>;

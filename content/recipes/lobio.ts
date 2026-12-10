import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "main",
  tags: ["one-pot"],
  minutes: 30,
  photo: "lobio.avif",
  ingredients: [
    {
      ingredient: "red-beans-cooked",
      amount: 260,
      note: { en: "tinned, drained", ru: "консервированная, без жидкости" },
    },
    { ingredient: "ghee", amount: 14 },
    {
      ingredient: "carrot",
      amount: 43,
      note: { en: "diced", ru: "кубиками" },
    },
    {
      ingredient: "onion",
      amount: 59,
      note: { en: "chopped", ru: "нарезанный" },
    },
    {
      ingredient: "bell-pepper",
      amount: 240,
      note: { en: "sliced", ru: "соломкой" },
    },
    {
      ingredient: "tomato",
      amount: 195,
      note: { en: "chopped", ru: "нарезанные" },
    },
    {
      ingredient: "walnuts",
      amount: 54,
      note: { en: "chopped", ru: "рубленые" },
    },
    { ingredient: "bay-leaf", amount: 0.2 },
    { ingredient: "dried-basil", amount: 0.2 },
    {
      ingredient: "khmeli-suneli",
      amount: 0.3,
      substitutes: { europe: "herbes-de-provence", india: "fenugreek" },
    },
    { ingredient: "coriander-seeds", amount: 1.5 },
    { ingredient: "chilli-flakes", amount: 0.5 },
    { ingredient: "garlic", amount: 8 },
    {
      ingredient: "coriander",
      amount: 11,
      note: { en: "chopped", ru: "рубленая" },
    },
    { ingredient: "salt", amount: 3 },
  ],
  en: {
    title: "Lobio",
    summary:
      "A Georgian-style stew of red beans, sweet peppers and walnuts. Hearty enough to eat on its own.",
    steps: [
      "Rinse the beans in a sieve and pour boiling water from the kettle over them.",
      "Warm the ghee in a heavy pan and fry the carrot, onion and pepper until soft, about 7 minutes.",
      "Add the beans, tomatoes, walnuts, bay leaf, basil, khmeli suneli, ground coriander and chilli. Cover and stew on a low heat for about 10 minutes.",
      "Add the garlic, fresh coriander and salt, and cook for 3 more minutes.",
    ],
    tips: [
      "To cook dried beans instead, soak about 85 g overnight and simmer for an hour or more until soft.",
      "Three sprigs of fresh basil can replace the dried basil.",
    ],
  },
  ru: {
    title: "Лобио",
    summary:
      "Грузинское блюдо из красной фасоли, сладкого перца и грецких орехов. Сытное, можно есть без гарнира.",
    steps: [
      "Промойте фасоль в дуршлаге и ошпарьте кипятком из чайника.",
      "Разогрейте топленое масло в казане или сотейнике и обжарьте морковь, лук и перец до мягкости, около 7 минут.",
      "Добавьте фасоль, помидоры, орехи, лавровый лист, базилик, хмели-сунели, молотый кориандр и чили. Накройте крышкой и тушите на тихом огне около 10 минут.",
      "Добавьте чеснок, кинзу и соль и тушите еще 3 минуты.",
    ],
    tips: [
      "Если хотите сварить фасоль сами, замочите около 85 г сухой фасоли на ночь и варите час или дольше до мягкости.",
      "Вместо сушеного базилика можно взять три веточки свежего.",
    ],
  },
} satisfies Recipe<IngredientId>;

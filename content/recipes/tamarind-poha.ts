import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "tamarind-poha.jpg",
  category: "main",
  tags: [],
  minutes: 15,
  ingredients: [
    {
      ingredient: "poha",
      amount: 40,
    },
    {
      ingredient: "tamarind-paste",
      amount: 5,
    },
    {
      ingredient: "water",
      amount: 20,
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
      suggestedAmount: 0.5,
    },
    {
      ingredient: "black-pepper",
      suggestedAmount: 0.3,
    },
  ],
  en: {
    title: "Tamarind Poha",
    summary:
      "Soft flattened rice tossed with tangy tamarind, grated coconut and fresh coriander.",
    steps: [
      "Prepare the poha according to the packet instructions and drain well.",
      "Stir the tamarind paste into the water. Add the dressing to the poha a little at a time and taste as you go.",
      "Fold in the coconut, chopped coriander and finely sliced curry leaves, if using. Season with salt and black pepper.",
    ],
    variations: [
      "If you have tamarind pulp, soak a small piece in hot water, mash and strain it. Use the strained liquid to dress the poha.",
      "For a warm version, pop mustard seeds in a little hot oil and briefly fry the curry leaves. Stir in the tamarind dressing, poha and coconut and warm through. Finish with toasted peanuts.",
    ],
  },
  ru: {
    title: "Поха с тамариндом",
    summary:
      "Мягкие рисовые хлопья с кислинкой тамаринда, тертым кокосом и свежей кинзой.",
    steps: [
      "Приготовьте поху по инструкции на упаковке и дайте воде стечь.",
      "Разведите тамариндовую пасту водой. Добавляйте заправку к похе понемногу, пробуя на вкус.",
      "Добавьте кокос, рубленую кинзу и, если используете, тонко нарезанные листья карри. Перемешайте, посолите и поперчите.",
    ],
    variations: [
      "Если у вас мякоть тамаринда, залейте небольшой кусочек горячей водой, разомните и протрите через сито. Заправьте поху получившимся соком.",
      "Для теплой подачи прогрейте зерна горчицы в небольшом количестве масла, пока они не начнут потрескивать. Слегка обжарьте листья карри, добавьте тамариндовую заправку, поху и кокос. Прогрейте и посыпьте поджаренным арахисом.",
    ],
  },
} satisfies Recipe<IngredientId>;

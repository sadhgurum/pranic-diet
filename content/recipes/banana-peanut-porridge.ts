import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "banana-peanut-porridge.jpg",
  category: "breakfast",
  tags: ["raw", "no-cook", "make-ahead"],
  minutes: 10,
  ingredients: [
    {
      ingredient: "peanuts",
      amount: 150,
      note: { en: "raw, soaked overnight", ru: "сырой, замоченный на ночь" },
    },
    { ingredient: "banana", amount: 240 },
    { ingredient: "water", amount: 150 },
    { ingredient: "ground-cardamom", amount: 0.5 },
    { ingredient: "honey", suggestedAmount: 10 },
  ],
  en: {
    title: "Banana and peanut porridge",
    summary:
      "A creamy, protein-rich porridge of soaked raw peanuts blended with banana and a little cardamom. Soak the nuts the night before and breakfast takes minutes.",
    steps: [
      "The evening before, cover the peanuts with plenty of water and leave them to soak overnight.",
      "In the morning, drain and rinse the peanuts.",
      "Blend them with the bananas until smooth.",
      "Add the cardamom and honey, then pour in water bit by bit until the porridge is as thick as you like. Blend once more and serve.",
    ],
    tips: ["Soaking time is not included in the cooking time."],
    variations: [
      "For a coarser porridge, pulse the soaked peanuts separately. Blend the bananas with jaggery syrup in place of honey and a squeeze of lemon, then stir in the peanuts and cardamom.",
      "For a smoothie, blend in about 100 ml more water for two servings. Add it a little at a time until the mixture is easy to pour.",
      "Almonds, cashews or a mix of nuts work just as well as peanuts.",
    ],
  },
  ru: {
    title: "Бананово-арахисовая каша",
    summary:
      "Сливочная сытная каша из замоченного сырого арахиса, банана и щепотки кардамона. Замочите орехи с вечера, и завтрак готов за несколько минут.",
    steps: [
      "Вечером залейте арахис большим количеством воды и оставьте на ночь.",
      "Утром слейте воду и промойте арахис.",
      "Взбейте его в блендере с бананами до гладкости.",
      "Добавьте кардамон и мед, затем понемногу подливайте воду, пока каша не станет нужной густоты. Еще раз взбейте и подавайте.",
    ],
    tips: ["Время замачивания в общее время не входит."],
    variations: [
      "Для каши с кусочками арахиса измельчите замоченный арахис отдельно. Взбейте бананы с сиропом из джаггери вместо меда и небольшим количеством лимонного сока, затем вмешайте арахис и кардамон.",
      "Для смузи добавьте еще примерно 100 мл воды на две порции. Подливайте воду понемногу и взбивайте, пока смесь не станет достаточно жидкой.",
      "Вместо арахиса можно взять миндаль, кешью или смесь орехов.",
    ],
  },
} satisfies Recipe<IngredientId>;

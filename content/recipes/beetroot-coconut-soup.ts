import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "soup",
  tags: ["one-pot"],
  minutes: 35,
  photo: "beetroot-coconut-soup.avif",
  ingredients: [
    {
      ingredient: "beetroot",
      amount: 325,
      note: { en: "peeled and cubed", ru: "очищенная, кубиками" },
    },
    { ingredient: "water", amount: 500 },
    { ingredient: "coconut-milk", amount: 180 },
    { ingredient: "lemon-juice", amount: 11 },
    { ingredient: "salt", amount: 3 },
    { ingredient: "black-pepper", amount: 0.3 },
    {
      ingredient: "dill",
      amount: 1,
      note: { en: "chopped", ru: "рубленый" },
      substitutes: { india: "coriander" },
    },
  ],
  en: {
    title: "Beetroot and coconut soup",
    summary:
      "A smooth, deep-pink soup of beetroot softened with coconut milk and brightened with lemon. Good hot, and just as good cold on a warm day.",
    steps: [
      "Put the beetroot in a pot, pour over the water and bring to the boil.",
      "Simmer, covered, for 20 to 25 minutes, until a knife slides in easily.",
      "Blend the beetroot with enough of its cooking water to make a smooth, pourable soup. A hand blender in the pot is easiest.",
      "Stir in the coconut milk, lemon juice, salt and pepper and warm through gently for 5 minutes without boiling.",
      "Sprinkle with the dill and serve.",
    ],
    tips: [
      "To serve it cold, let the soup cool and keep it in the fridge for up to two days.",
      "Small beetroots cook faster. You can also boil them whole and peel them afterwards; this takes about twice as long.",
    ],
  },
  ru: {
    title: "Свекольный суп на кокосовом молоке",
    summary:
      "Нежный суп-пюре из свеклы с кокосовым молоком и лимонным соком. Хорош горячим, а в жаркий день и холодным.",
    steps: [
      "Положите свеклу в кастрюлю, залейте водой и доведите до кипения.",
      "Варите под крышкой 20–25 минут, пока нож не будет легко входить в свеклу.",
      "Пюрируйте свеклу, подливая отвар, пока суп не станет гладким и не слишком густым. Удобнее всего погружным блендером прямо в кастрюле.",
      "Добавьте кокосовое молоко, лимонный сок, соль и перец и прогрейте 5 минут на слабом огне, не доводя до кипения.",
      "Посыпьте укропом и подавайте.",
    ],
    tips: [
      "Чтобы подать суп холодным, остудите его. В холодильнике он хранится до двух дней.",
      "Мелкая свекла варится быстрее. Можно сварить ее целиком и очистить потом, но это займет примерно вдвое больше времени.",
    ],
  },
} satisfies Recipe<IngredientId>;

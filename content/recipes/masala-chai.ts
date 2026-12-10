import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "drink",
  tags: ["one-pot"],
  minutes: 15,
  photo: "tea.avif",
  ingredients: [
    { ingredient: "boiling-water", amount: 290 },
    { ingredient: "nutmeg", amount: 0.6 },
    { ingredient: "cloves", amount: 0.3 },
    { ingredient: "cinnamon", amount: 0.8 },
    {
      ingredient: "cardamom",
      amount: 1.5,
      note: { en: "crushed", ru: "раздавленный" },
    },
    { ingredient: "black-cardamom", amount: 0.4, optional: true },
    { ingredient: "sugar", amount: 15 },
    {
      ingredient: "ginger",
      amount: 4,
      note: { en: "finely grated", ru: "мелко натертый" },
    },
    { ingredient: "black-tea", amount: 6, note: { en: "pu-erh", ru: "пуэр" } },
    {
      ingredient: "milk",
      amount: 190,
      note: { en: "low-fat", ru: "нежирное" },
    },
  ],
  en: {
    title: "Masala chai",
    summary:
      "Spiced milky tea with ginger, cardamom and cloves. A well-balanced, warming cup for a quiet evening.",
    steps: [
      "Put the boiling water in a pan with the nutmeg, cloves, cinnamon, both cardamoms, sugar and ginger. Simmer for 5 minutes.",
      "Add the tea and simmer for another 5 minutes.",
      "Pour in the milk and bring back to the boil.",
      "Strain through a fine sieve or muslin and serve hot.",
    ],
    tips: [
      "Go carefully with the ginger: it sharpens the cardamom and adds real heat, and milk hardly softens it. Taste as you go.",
      "Use fresh ginger rather than dried.",
      "Pu-erh is sold in tea and spice shops; pick one whose aroma you like.",
      "For a caffeine-free, vegan version, leave out the tea and milk, simmer the spices, sugar and ginger in the water for 10 minutes, strain and sweeten with honey at the end.",
    ],
  },
  ru: {
    title: "Чай масала",
    summary:
      "Пряный чай с молоком, имбирем, кардамоном и гвоздикой. Выверенный согревающий напиток для тихого вечера.",
    steps: [
      "Залейте кипятком в кастрюле мускатный орех, гвоздику, корицу, оба кардамона, сахар и имбирь. Варите 5 минут.",
      "Всыпьте чай и варите еще 5 минут.",
      "Влейте молоко и доведите до кипения.",
      "Процедите через мелкое сито или марлю и подавайте горячим.",
    ],
    tips: [
      "С имбирем осторожнее: он усиливает аромат кардамона и дает остроту, а молоко ее почти не смягчает. Пробуйте напиток в процессе.",
      "Сушеный имбирь не подойдет, берите свежий.",
      "Пуэр продается в чайных магазинах и магазинах специй. Выбирайте тот, чей аромат вам нравится.",
      "Для веганского варианта без кофеина не берите чай и молоко: варите специи, сахар и имбирь в воде 10 минут, процедите и в конце добавьте мед.",
    ],
  },
} satisfies Recipe<IngredientId>;

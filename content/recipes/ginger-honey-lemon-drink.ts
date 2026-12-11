import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "ginger-honey-lemon-drink.jpg",
  category: "drink",
  tags: ["raw", "no-cook"],
  minutes: 10,
  ingredients: [
    {
      ingredient: "ginger",
      amount: 80,
      note: {
        en: "peeled and finely grated",
        ru: "очищенный и мелко натертый",
      },
    },
    { ingredient: "honey", amount: 54 },
    { ingredient: "lemon-juice", amount: 20 },
    { ingredient: "water", amount: 380 },
  ],
  en: {
    title: "Ginger, honey and lemon drink",
    summary:
      "A sharp, warming drink of fresh ginger juice, honey and lemon. Traditionally taken to help the body resist colds.",
    steps: [
      "Squeeze the grated ginger firmly through a piece of cloth or a fine sieve to collect the juice.",
      "Stir the ginger juice, honey and lemon juice into the water until the honey dissolves.",
      "Drink straight away.",
    ],
    tips: [
      "For a daily morning tonic, let fresh ginger juice settle for 15 minutes, pour off the clear part and keep it in the fridge for up to six days. Take 2 teaspoons of it with 2 teaspoons of honey on an empty stomach.",
      "Use water no warmer than about 40 °C so the honey keeps its goodness.",
    ],
    variations: [
      "For a milder warm drink, simmer a little grated ginger in the water for 10 minutes. Strain, then leave it to cool until comfortably warm before adding the lemon juice and honey.",
    ],
  },
  ru: {
    title: "Напиток с имбирем, медом и лимоном",
    summary:
      "Острый согревающий напиток из свежего имбирного сока, меда и лимона. Традиционно его пьют, чтобы реже простужаться.",
    steps: [
      "Крепко отожмите тертый имбирь через ткань или мелкое сито, чтобы собрать сок.",
      "Размешайте имбирный и лимонный сок и мед в воде, пока мед не растворится.",
      "Сразу выпейте.",
    ],
    tips: [
      "Для ежедневного утреннего приема дайте свежему имбирному соку отстояться 15 минут, слейте прозрачную часть и храните в холодильнике до шести дней. Принимайте натощак по 2 ч. л. сока с 2 ч. л. меда.",
      "Вода должна быть не горячее 40 °C, чтобы мед сохранил свои свойства.",
    ],
    variations: [
      "Для мягкого теплого напитка проварите немного тертого имбиря в воде на слабом огне 10 минут. Процедите, дайте немного остыть и добавьте лимонный сок и мед.",
    ],
  },
} satisfies Recipe<IngredientId>;

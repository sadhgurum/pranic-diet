import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "drink",
  tags: ["one-pot"],
  minutes: 15,
  photo: "ginger.jpg",
  ingredients: [
    {
      ingredient: "ginger",
      amount: 10,
      note: { en: "finely grated", ru: "мелко натертый" },
    },
    { ingredient: "boiling-water", amount: 500 },
    { ingredient: "lemon-juice", amount: 7.5 },
    { ingredient: "honey", amount: 25 },
  ],
  en: {
    title: "Ginger, honey and lemon drink",
    summary:
      "A warming fresh ginger brew with lemon and honey. Just right on a cold day.",
    steps: [
      "Put the grated ginger in a pan with the boiling water and simmer for 10 minutes.",
      "Strain and leave to cool until comfortably warm.",
      "Stir in the lemon juice and honey.",
    ],
    variations: [
      "Add a little dried hibiscus while it simmers for a tangier, ruby-red drink.",
      "A pinch of black pepper is a good addition.",
      "For a sharper, unheated drink for two, squeeze 80 g freshly grated ginger through a fine sieve. Stir the juice into 380 ml room-temperature water with 20 ml lemon juice and 54 g honey.",
    ],
  },
  ru: {
    title: "Напиток с имбирем, медом и лимоном",
    summary:
      "Согревающий напиток из свежего имбиря с лимоном и медом. То, что нужно в холодный день.",
    steps: [
      "Залейте тертый имбирь кипятком и варите 10 минут.",
      "Процедите и дайте остыть до приятной теплоты.",
      "Добавьте лимонный сок и мед.",
    ],
    variations: [
      "Добавьте при варке немного каркаде, получится еще интереснее.",
      "Щепотка черного перца в напитке тоже хороша.",
      "Для более острого напитка без нагревания на две порции отожмите 80 г свежего тертого имбиря через мелкое сито. Размешайте сок в 380 мл воды комнатной температуры с 20 мл лимонного сока и 54 г меда.",
    ],
  },
} satisfies Recipe<IngredientId>;

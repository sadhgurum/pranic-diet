import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "baked-potatoes.jpg",
  category: "main",
  tags: [],
  minutes: 40,
  ingredients: [
    { ingredient: "potato", amount: 500 },
    {
      ingredient: "herbes-de-provence",
      amount: 1,
      substitutes: { india: "oregano" },
    },
    { ingredient: "salt", amount: 3 },
    {
      ingredient: "olive-oil",
      amount: 22,
      substitutes: { india: "sunflower-oil" },
    },
  ],
  en: {
    title: "Oven-baked potatoes",
    summary:
      "Thick potato slices baked with herbs and oil until golden. Almost no work: the oven does it all.",
    steps: [
      "Heat the oven to 180–190 °C.",
      "Wash the potatoes and cut them into thick slices or wedges. There is no need to peel them.",
      "Spread them on a baking tray in one layer, sprinkle with the herbs and salt, then drizzle generously with the oil and toss.",
      "Bake for about 30 minutes, until golden and soft inside.",
    ],
    tips: [
      "Covered with foil, the potatoes can bake at 220 °C; take the foil off for the last 5 minutes to brown them.",
      "Serve with yoghurt and mint sauce.",
    ],
    variations: [
      "Instead of the herbs, try a tablespoon of sambar masala or curry powder, or a mix of oregano, black pepper, paprika and basil.",
    ],
  },
  ru: {
    title: "Картофель, запеченный в духовке",
    summary:
      "Толстые ломтики картофеля, запеченные с травами и маслом до золотистой корочки. Работы почти никакой, всё делает духовка.",
    steps: [
      "Разогрейте духовку до 180–190 °C.",
      "Вымойте картофель и нарежьте толстыми ломтиками или дольками. Чистить не обязательно.",
      "Разложите в один слой на противне, посыпьте травами и солью, щедро полейте маслом и перемешайте.",
      "Запекайте около 30 минут, пока картофель не зарумянится и не станет мягким внутри.",
    ],
    tips: [
      "Под фольгой картофель можно печь при 220 °C. Снимите фольгу за 5 минут до конца, чтобы он подрумянился.",
      "Подавайте с йогуртовым соусом с мятой.",
    ],
    variations: [
      "Вместо трав попробуйте 1 ст. л. самбар-масалы или карри либо смесь орегано, черного перца, паприки и базилика.",
    ],
  },
} satisfies Recipe<IngredientId>;

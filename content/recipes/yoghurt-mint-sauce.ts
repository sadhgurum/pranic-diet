import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "sauce",
  tags: ["no-cook"],
  minutes: 5,
  photo: "yoghurt-mint-sauce.jpg",
  ingredients: [
    {
      ingredient: "cucumber",
      amount: 26,
      note: { en: "coarsely grated", ru: "натертый на крупной терке" },
    },
    {
      ingredient: "mint",
      amount: 2,
      note: { en: "finely chopped", ru: "мелко нарезанная" },
    },
    {
      ingredient: "dill",
      suggestedAmount: 3,
      note: { en: "finely chopped", ru: "мелко нарезанный" },
      substitutes: { india: "coriander" },
    },
    {
      ingredient: "yoghurt",
      amount: 52,
      note: { en: "thick, Greek-style", ru: "густой, греческий" },
    },
  ],
  en: {
    title: "Yoghurt and mint sauce",
    summary:
      "A cool, fresh sauce of thick yoghurt, grated cucumber and mint. Ready in five minutes and lovely with baked or mashed potatoes.",
    steps: [
      "Grate the cucumber on the coarse side of a grater.",
      "Finely chop the mint and dill.",
      "Stir the cucumber and herbs into the yoghurt and serve.",
    ],
    tips: [
      "If the cucumber is very juicy, squeeze it lightly before adding so the sauce stays thick.",
      "A pinch of salt brings out the flavour of the herbs.",
    ],
  },
  ru: {
    title: "Йогуртовый соус с мятой",
    summary:
      "Освежающий соус из густого йогурта, тертого огурца и мяты. Готовится за пять минут и прекрасно подходит к запеченному картофелю или пюре.",
    steps: [
      "Натрите огурец на крупной терке.",
      "Мелко нарежьте мяту и укроп.",
      "Смешайте огурец и зелень с йогуртом и подавайте.",
    ],
    tips: [
      "Если огурец очень сочный, слегка отожмите его, чтобы соус остался густым.",
      "Щепотка соли сделает вкус зелени ярче.",
    ],
  },
} satisfies Recipe<IngredientId>;

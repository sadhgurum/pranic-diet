import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "honey-yoghurt-bread-slices.jpg",
  category: "dessert",
  tags: ["no-cook"],
  minutes: 5,
  ingredients: [
    {
      ingredient: "bread",
      amount: 60,
      note: { en: "2 slices", ru: "2 ломтика" },
    },
    { ingredient: "butter", amount: 10 },
    { ingredient: "honey", amount: 30 },
    {
      ingredient: "yoghurt",
      amount: 60,
      note: { en: "thick, full-fat", ru: "густой, жирный" },
    },
  ],
  en: {
    title: "Bread with butter, honey and yoghurt",
    summary:
      "Slices of bread layered with butter, honey and thick yoghurt. A simple sweet treat instead of doughnuts and shop biscuits.",
    steps: [
      "Cut the bread into slices.",
      "Spread each slice with butter, then press the middle down lightly with a spoon to make a shallow hollow.",
      "Spoon over a layer of honey, then top with the yoghurt and serve.",
    ],
    tips: [
      "Coconut oil works instead of butter, and a slice of soft cheese instead of yoghurt.",
    ],
  },
  ru: {
    title: "Хлеб с маслом, медом и йогуртом",
    summary:
      "Ломтики хлеба со слоями масла, меда и густого йогурта. Простое сладкое угощение вместо пончиков и магазинного печенья.",
    steps: [
      "Нарежьте хлеб ломтиками.",
      "Намажьте каждый ломтик маслом и слегка придавите середину ложкой, чтобы получилось небольшое углубление.",
      "Положите слой меда, сверху йогурт и подавайте.",
    ],
    tips: [
      "Вместо сливочного масла подойдет кокосовое, а вместо йогурта ломтик мягкого сыра.",
    ],
  },
} satisfies Recipe<IngredientId>;

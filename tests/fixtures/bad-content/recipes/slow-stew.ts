import type { Recipe } from "../../../../src/domain/types.ts";

export default {
  category: "main",
  tags: [],
  minutes: 90,
  photo: "stew.avif",
  ingredients: [{ ingredient: "dragonfruit", amount: 100 }],
  en: { title: "Slow stew", summary: "Too slow.", steps: ["Wait."] },
  ru: { title: "Рагу", summary: "Слишком долго.", steps: ["Ждите."] },
} satisfies Recipe;

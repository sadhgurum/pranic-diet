import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "dessert",
  tags: ["no-cook"],
  minutes: 20,
  photo: "choco.avif",
  ingredients: [
    {
      ingredient: "green-buckwheat",
      amount: 10,
      substitutes: { europe: "buckwheat" },
      note: { en: "for rolling", ru: "для обсыпки" },
    },
    {
      ingredient: "dates",
      amount: 160,
      note: { en: "stoned", ru: "без косточек" },
    },
    { ingredient: "cocoa-butter", amount: 16 },
    { ingredient: "cocoa", amount: 8 },
    { ingredient: "vanilla-extract", amount: 2.5 },
  ],
  en: {
    title: "Date chocolates",
    summary:
      "Chocolate truffles made from dates, cocoa and cocoa butter, with no added sugar. Simple, rich and quick.",
    steps: [
      "Grind the buckwheat to flour in a coffee grinder and set it aside for rolling.",
      "Put the dates through a mincer, or chop them finely in a food processor.",
      "Grate the cocoa butter finely, or melt it in a bowl set over hot water from the kettle.",
      "Mix the dates, cocoa butter, cocoa and vanilla into a smooth mass.",
      "Roll into small balls and coat them in the buckwheat flour or a little cocoa.",
    ],
    tips: [
      "Make a bigger batch if you like, but keep the proportions.",
      "Kept in the fridge, the chocolates firm up nicely.",
    ],
    variations: [
      "For a caffeine-free version, use carob powder instead of cocoa.",
    ],
  },
  ru: {
    title: "Шоколад из фиников",
    summary:
      "Шоколадные конфеты из фиников, какао и какао-масла, без сахара. Просто, насыщенно и быстро.",
    steps: [
      "Измельчите гречку в кофемолке в муку и отложите для обсыпки.",
      "Пропустите финики через мясорубку или мелко порубите в блендере.",
      "Мелко натрите какао-масло или растопите его в миске над горячей водой из чайника.",
      "Смешайте финики, какао-масло, какао и ваниль в однородную массу.",
      "Скатайте небольшие шарики и обваляйте в гречневой муке или в какао.",
    ],
    tips: [
      "Можно сделать больше, но соблюдайте пропорции.",
      "В холодильнике конфеты хорошо застывают.",
    ],
    variations: ["Для варианта без кофеина замените какао порошком кэроба."],
  },
} satisfies Recipe<IngredientId>;

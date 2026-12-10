import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "salad",
  tags: ["raw", "no-cook"],
  minutes: 5,
  photo: "clean-salat.avif",
  ingredients: [
    {
      ingredient: "carrot",
      amount: 200,
      note: { en: "coarsely grated", ru: "на крупной терке" },
    },
    {
      ingredient: "chinese-cabbage",
      amount: 200,
      note: { en: "roughly chopped", ru: "крупно нарезанная" },
    },
    {
      ingredient: "parsley",
      amount: 24,
      note: { en: "roughly chopped", ru: "крупно нарезанная" },
    },
    {
      ingredient: "sunflower-oil",
      amount: 36,
      note: { en: "cold-pressed", ru: "холодного отжима" },
    },
    { ingredient: "coriander-seeds", amount: 1.5 },
    { ingredient: "chilli-flakes", amount: 1 },
    { ingredient: "honey", amount: 11 },
    { ingredient: "lemon-juice", amount: 16 },
  ],
  en: {
    title: "Cleansing salad",
    summary:
      "Crunchy carrot and Chinese cabbage with a light honey-lemon dressing. Plain, cheap and full of fibre: perhaps the only salad you need.",
    steps: [
      "Put the carrot, cabbage and parsley in a bowl.",
      "Add the oil, ground coriander, chilli, honey and lemon juice and toss well.",
    ],
    tips: [
      "Make a large bowl at once: it is easy to multiply.",
      "Keep it simple and don't add peppers or tomatoes. If you get bored, try other root vegetables and greens.",
      "Rough fibre like this works as a gentle broom for the gut, and it suits any time of day. Try it daily for three weeks and see how you feel.",
    ],
  },
  ru: {
    title: "Салат для очищения",
    summary:
      "Хрустящая морковь и пекинская капуста с легкой медово-лимонной заправкой. Просто, дешево и много клетчатки: возможно, единственный салат, который вам нужен.",
    steps: [
      "Сложите в миску морковь, капусту и зелень.",
      "Добавьте масло, молотый кориандр, чили, мед и лимонный сок и хорошо перемешайте.",
    ],
    tips: [
      "Делайте сразу большую миску: рецепт легко умножить.",
      "Не добавляйте перец или помидоры. Если надоест, поэкспериментируйте с другими корнеплодами и зеленью.",
      "Грубая клетчатка работает как мягкая метла для кишечника, а есть такой салат можно в любое время суток. Попробуйте есть его каждый день три недели и оцените результат.",
    ],
  },
} satisfies Recipe<IngredientId>;

import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "dessert",
  tags: [],
  minutes: 35,
  photo: "oatmeal-pie.avif",
  ingredients: [
    { ingredient: "sugar", amount: 32 },
    { ingredient: "kefir", amount: 40, substitutes: { india: "yoghurt" } },
    {
      ingredient: "butter",
      amount: 14,
      note: { en: "melted", ru: "растопленное" },
    },
    { ingredient: "wholewheat-flour", amount: 29 },
    { ingredient: "quick-oats", amount: 16 },
    { ingredient: "raisins", amount: 5 },
    { ingredient: "baking-soda", amount: 0.7 },
    { ingredient: "salt", amount: 0.7 },
    { ingredient: "cinnamon", amount: 0.2 },
    { ingredient: "vanilla-sugar", amount: 0.6, optional: true },
  ],
  en: {
    title: "Oatmeal pie",
    summary:
      "A soft, lightly spiced oat and raisin bake that you mix in one bowl. Handy when guests arrive unexpectedly.",
    steps: [
      "Heat the oven to 180 °C and line a small baking tray with baking paper.",
      "In a bowl, stir the sugar into the kefir, then add the melted butter.",
      "Add the flour, oats, raisins, soda, salt, cinnamon and vanilla sugar, if using, in that order, mixing after each.",
      "Pour the batter onto the tray and spread it evenly.",
      "Bake for about 20 minutes, until golden and springy. Cool a little before cutting.",
    ],
    tips: [
      "Sour cream or thick Greek yoghurt can replace the kefir.",
      "Jaggery works in place of sugar. To sweeten with honey instead, leave out the sugar and spread honey over the pie once it has cooled to lukewarm; honey should not be heated.",
    ],
  },
  ru: {
    title: "Овсяный пирог",
    summary:
      "Мягкий пирог с овсянкой, изюмом и корицей, всё смешивается в одной миске. Выручает, когда гости приходят неожиданно.",
    steps: [
      "Разогрейте духовку до 180 °C и застелите небольшой противень пергаментом.",
      "В миске размешайте сахар в кефире, затем добавьте растопленное масло.",
      "Добавляйте по порядку муку, хлопья, изюм, соду, соль, корицу и, по желанию, ванильный сахар, каждый раз перемешивая.",
      "Вылейте тесто на противень и разровняйте.",
      "Выпекайте около 20 минут, пока пирог не зарумянится и не станет упругим. Немного остудите и нарежьте.",
    ],
    tips: [
      "Вместо кефира подойдет сметана или густой греческий йогурт.",
      "Сахар можно заменить джаггери. Если хотите подсластить медом, не кладите сахар, а смажьте медом остывший до теплого пирог: мед нельзя нагревать.",
    ],
  },
} satisfies Recipe<IngredientId>;

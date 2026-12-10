import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "side",
  tags: ["raw", "no-cook", "sprouts", "make-ahead"],
  minutes: 10,
  photo: "grech.avif",
  ingredients: [
    {
      ingredient: "green-buckwheat",
      amount: 85,
      note: {
        en: "sprouted (weight before sprouting)",
        ru: "пророщенная (вес до проращивания)",
      },
    },
    {
      ingredient: "cherry-tomatoes",
      amount: 200,
      note: { en: "halved", ru: "половинками" },
    },
    {
      ingredient: "parsley",
      amount: 25,
      note: { en: "chopped", ru: "рубленая" },
    },
    { ingredient: "lemon-juice", amount: 15 },
    { ingredient: "salt", amount: 3 },
  ],
  en: {
    title: "Sprouted green buckwheat",
    summary:
      "Living, sprouted buckwheat with tomatoes and herbs. Nutritious enough to eat every day; sprout it a day ahead.",
    steps: [
      "A day ahead, rinse the buckwheat and cover it with cold water for 20 to 30 minutes. Drain and rinse.",
      "Spread it in a colander with fine holes set over a tray. Cover loosely, leaving a finger-wide gap for air, and leave for about 18 hours, until it sprouts. It will roughly double in volume.",
      "Mix the sprouted buckwheat with the tomatoes, parsley, lemon juice and salt.",
    ],
    tips: [
      "On its own sprouted buckwheat tastes of very little, so season it well. The proportions are flexible.",
      "Fresh coriander or rocket work as well as parsley; any ripe seasonal tomatoes can replace cherry tomatoes.",
      "For a richer version, crumble in about 175 g of feta and leave out the lemon juice and salt.",
      "If it sprouts slowly, the room is too cold. If it starts to smell, it was too warm, had no air or sat in the water too long.",
      "Sprout a larger batch and keep the rest in a closed container in the fridge for a few days.",
    ],
  },
  ru: {
    title: "Живая гречка",
    summary:
      "Пророщенная зеленая гречка с помидорами и зеленью. Ее можно есть хоть каждый день; прорастить нужно за сутки.",
    steps: [
      "За сутки промойте гречку и залейте холодной водой на 20–30 минут. Слейте воду и промойте.",
      "Распределите гречку в дуршлаге с мелкими отверстиями над поддоном. Накройте неплотно, оставив щель шириной в палец для воздуха, и оставьте примерно на 18 часов, пока не прорастет. Объем увеличится примерно вдвое.",
      "Смешайте пророщенную гречку с помидорами, петрушкой, лимонным соком и солью.",
    ],
    tips: [
      "Сама по себе пророщенная гречка почти безвкусная, поэтому ее нужно хорошо приправить. Пропорции примерные.",
      "Вместо петрушки подойдет кинза или руккола, вместо черри — любые спелые сезонные помидоры.",
      "Для более сытного варианта добавьте около 175 г брынзы вместо лимонного сока и соли.",
      "Если гречка прорастает медленно, в комнате холодно. Если подгнивает, значит, было слишком жарко, не было доступа воздуха или ее передержали в воде.",
      "Проращивайте сразу побольше и храните остатки в закрытом контейнере в холодильнике несколько дней.",
    ],
  },
} satisfies Recipe<IngredientId>;

import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "soup",
  tags: ["one-pot"],
  minutes: 15,
  photo: "tomatoe-soup.avif",
  ingredients: [
    { ingredient: "ghee", amount: 6 },
    { ingredient: "wheat-flour", amount: 3.5 },
    { ingredient: "boiling-water", amount: 115 },
    {
      ingredient: "tomato",
      amount: 450,
      note: { en: "cut into wedges", ru: "дольками" },
    },
    { ingredient: "salt", amount: 3 },
    { ingredient: "black-pepper", amount: 0.3 },
    {
      ingredient: "herbes-de-provence",
      amount: 0.4,
      substitutes: { india: "oregano" },
    },
    { ingredient: "garlic", amount: 2.5 },
    {
      ingredient: "parsley",
      amount: 10,
      note: { en: "chopped", ru: "рубленая" },
      substitutes: { india: "coriander" },
    },
    {
      ingredient: "feta-cheese",
      amount: 40,
      optional: true,
      substitutes: { india: "paneer" },
    },
  ],
  en: {
    title: "Cream of tomato soup",
    summary:
      "A real tomato soup made from fresh tomatoes in a quarter of an hour, nothing like the diluted paste served in cafés.",
    steps: [
      "Warm the ghee in a pot and fry the flour, stirring, until golden.",
      "Pour in the boiling water and stir until smooth.",
      "Add the tomatoes, salt, pepper, herbs and garlic and bring to the boil.",
      "Blend until smooth and simmer for 1 more minute.",
      "Serve with the parsley and crumbled feta, if you like.",
    ],
    tips: [
      "Garlic-rubbed rye crispbreads go well on the side.",
      "Half the amount of dried oregano works in place of herbes de Provence.",
    ],
  },
  ru: {
    title: "Томатный суп-пюре",
    summary:
      "Настоящий томатный суп из свежих помидоров за четверть часа, совсем не похожий на разведенную томатную пасту из ресторанов.",
    steps: [
      "Разогрейте в кастрюле топленое масло и обжарьте муку, помешивая, до золотистого цвета.",
      "Влейте кипяток и размешайте до однородности.",
      "Добавьте помидоры, соль, перец, травы и чеснок и доведите до кипения.",
      "Пюрируйте блендером и варите еще минуту.",
      "Подавайте с петрушкой и, по желанию, с брынзой.",
    ],
    tips: [
      "К супу хорошо подать ржаные хлебцы, натертые чесноком.",
      "Вместо прованских трав можно взять вдвое меньше сушеного орегано.",
    ],
  },
} satisfies Recipe<IngredientId>;

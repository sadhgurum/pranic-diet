import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "ragi-dosa.jpg",
  category: "breakfast",
  tags: ["make-ahead"],
  minutes: 25,
  ingredients: [
    { ingredient: "ragi-flour", amount: 50 },
    { ingredient: "urad-flour", amount: 50 },
    { ingredient: "water", amount: 160 },
    { ingredient: "cumin", amount: 1, optional: true },
    { ingredient: "curry-leaves", amount: 1 },
    { ingredient: "salt", amount: 1.5 },
    { ingredient: "sunflower-oil", amount: 10 },
  ],
  en: {
    title: "Ragi Dosa",
    summary:
      "Thin, savoury pancakes made with finger millet flour, urad dal flour and curry leaves. Allow two hours for the batter to rest.",
    steps: [
      "Mix the two flours in a bowl. Whisk in most of the water gradually until the batter is smooth, then cover it and leave it to rest for two hours.",
      "Tear the curry leaves into small pieces and stir them in with the salt and cumin, if using. Add the remaining water as needed so the batter pours easily.",
      "Heat a flat griddle or non-stick frying pan over medium heat and brush it lightly with oil. Pour in a small ladleful of batter and use the back of the ladle to spread it thinly from the centre.",
      "When the surface sets and the edges lift, turn the dosa and cook the other side briefly. Stir the batter before making the next one and oil the pan lightly as needed.",
    ],
    variations: [
      "For a shorter rest, replace about 30 ml of the water with 30 g of plain yoghurt for two servings. Let the batter stand for 15–20 minutes. This version contains dairy.",
    ],
  },
  ru: {
    title: "Доса из раги",
    summary:
      "Тонкие несладкие блины из муки раги и урад-дала с листьями карри. Дайте тесту постоять два часа.",
    steps: [
      "Смешайте в миске оба вида муки. Постепенно влейте большую часть воды, помешивая венчиком. Когда тесто станет однородным, накройте миску и оставьте на два часа.",
      "Порвите листья карри на мелкие кусочки и добавьте в тесто вместе с солью и зирой, если ее используете. При необходимости долейте оставшуюся воду, чтобы тесто легко лилось.",
      "Разогрейте плоскую или антипригарную сковороду на среднем огне и слегка смажьте маслом. Налейте немного теста и распределите его тонким слоем от центра к краям обратной стороной половника.",
      "Когда поверхность схватится, а края начнут отходить от сковороды, переверните досу и недолго подержите на другой стороне. Перед следующим блином перемешайте тесто и при необходимости снова смажьте сковороду маслом.",
    ],
    variations: [
      "Чтобы сократить время, на две порции возьмите 30 г натурального йогурта вместо примерно 30 мл воды. Дайте тесту постоять 15–20 минут. В этом варианте есть молочные продукты.",
    ],
  },
} satisfies Recipe<IngredientId>;

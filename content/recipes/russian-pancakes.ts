import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "russian-pancakes.jpg",
  category: "breakfast",
  tags: [],
  minutes: 40,
  ingredients: [
    { ingredient: "milk", amount: 450 },
    { ingredient: "baking-soda", amount: 1 },
    { ingredient: "salt", amount: 1.5 },
    { ingredient: "sugar", amount: 11 },
    { ingredient: "cornflour", amount: 10 },
    { ingredient: "wheat-flour", amount: 110 },
    { ingredient: "ghee", amount: 18 },
  ],
  en: {
    title: "Russian pancakes without eggs",
    summary:
      "Thin, soft bliny made without eggs: a little cornflour and hot milk hold the batter together. Serve with honey, sour cream or jam.",
    steps: [
      "In a bowl, mix half of the milk with the baking soda, salt, sugar, cornflour and flour. Whisk to a smooth batter about as thick as sour cream.",
      "Melt the ghee, keep a little aside for the pan and stir the rest into the batter.",
      "Bring the rest of the milk to the boil and pour it into the batter in a thin stream, whisking all the time.",
      "Heat a frying pan well and brush it with a little ghee. Pour in a small ladle of batter and tilt the pan so it spreads thinly.",
      "Cook until the edges turn golden, flip and cook for another 20 to 30 seconds. Repeat with the rest of the batter.",
    ],
    tips: [
      "If the first pancake tears, let the batter rest for 5 minutes and make sure the pan is properly hot.",
      "Stack the pancakes on a plate and brush each with a little ghee so they stay soft.",
    ],
  },
  ru: {
    title: "Блины без яиц",
    summary:
      "Тонкие мягкие блины без яиц: тесто держится благодаря крахмалу и заварке кипящим молоком. Подавайте с медом, сметаной или вареньем.",
    steps: [
      "Смешайте в миске половину молока с содой, солью, сахаром, крахмалом и мукой. Взбейте венчиком до гладкого теста консистенции густой сметаны.",
      "Растопите топленое масло, немного оставьте для сковороды, остальное вмешайте в тесто.",
      "Доведите оставшееся молоко до кипения и тонкой струйкой влейте в тесто, всё время помешивая.",
      "Хорошо разогрейте сковороду и смажьте ее маслом. Налейте небольшой половник теста и наклоните сковороду, чтобы оно растеклось тонким слоем.",
      "Жарьте, пока края не зарумянятся, переверните и подержите еще 20–30 секунд. Так же испеките остальные блины.",
    ],
    tips: [
      "Если первый блин рвется, дайте тесту постоять 5 минут и как следует разогрейте сковороду.",
      "Складывайте блины стопкой и смазывайте каждый топленым маслом, тогда они останутся мягкими.",
    ],
  },
} satisfies Recipe<IngredientId>;

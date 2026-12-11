import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "sesame-tahini-spread.jpg",
  category: "sauce",
  tags: ["raw", "no-cook"],
  minutes: 10,
  ingredients: [
    {
      ingredient: "sesame-seeds",
      amount: 39,
      note: { en: "white", ru: "белый" },
    },
    { ingredient: "sesame-oil", amount: 4 },
    { ingredient: "lemon-juice", amount: 12 },
    {
      ingredient: "parsley",
      amount: 2,
      substitutes: { india: "coriander" },
      note: { en: "chopped", ru: "рубленая" },
    },
    { ingredient: "garlic", amount: 2.5 },
    { ingredient: "chilli-flakes", amount: 0.1 },
    { ingredient: "salt", amount: 0.8 },
    { ingredient: "cumin", amount: 0.3, optional: true },
  ],
  en: {
    title: "Sesame tahini spread",
    summary:
      "A thick, savoury sesame paste that tastes almost like cheese. Spread it on crispbread or use it as a dip.",
    steps: [
      "Grind the sesame seeds finely in a coffee grinder.",
      "In a small blender, blend the sesame oil, lemon juice, parsley, garlic, chilli, salt and cumin, if using.",
      "Mix the ground sesame into the blended mixture until smooth and thick.",
    ],
    tips: [
      "For a runnier sauce, stir in a little water, a spoonful at a time.",
    ],
  },
  ru: {
    title: "Тахини",
    summary:
      "Густая соленая кунжутная паста, по вкусу почти как сыр. Намазывайте на хлебцы или макайте в нее овощи.",
    steps: [
      "Мелко измельчите кунжут в кофемолке.",
      "В мельничке или маленьком блендере перетрите кунжутное масло, лимонный сок, петрушку, чеснок, чили, соль и, по желанию, зиру.",
      "Смешайте молотый кунжут с этой смесью до однородной густой пасты.",
    ],
    tips: ["Для более жидкого соуса добавляйте воду по ложке и перемешивайте."],
  },
} satisfies Recipe<IngredientId>;

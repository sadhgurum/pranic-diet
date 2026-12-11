import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "no-bake-sesame-cookies.jpg",
  category: "dessert",
  tags: ["raw", "no-cook"],
  minutes: 5,
  ingredients: [
    { ingredient: "sesame-seeds", amount: 105 },
    { ingredient: "honey", amount: 53 },
    { ingredient: "vanilla-sugar", amount: 2 },
  ],
  en: {
    title: "No-bake sesame cookies",
    summary:
      "Rich, sweet little cookies of ground sesame and honey that taste like shortbread. Ready in five minutes, no oven.",
    steps: [
      "Grind the sesame seeds finely in a coffee grinder.",
      "Mix them with the honey and vanilla sugar into a soft dough.",
      "Shape into small flat cookies.",
    ],
    tips: [
      "If white sesame does not agree with you, try unhulled black sesame: it is not bleached.",
    ],
  },
  ru: {
    title: "Кунжутное печенье без выпечки",
    summary:
      "Сладкое сытное печенье из молотого кунжута и меда, по вкусу как песочное тесто. Пять минут и без духовки.",
    steps: [
      "Мелко измельчите кунжут в кофемолке.",
      "Смешайте его с медом и ванильным сахаром в мягкое тесто.",
      "Сформуйте небольшие плоские печенья.",
    ],
    tips: [
      "Если белый кунжут вам не подходит, попробуйте черный нешлифованный: его не отбеливают.",
    ],
  },
} satisfies Recipe<IngredientId>;

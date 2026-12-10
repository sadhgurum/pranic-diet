import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "dessert",
  tags: ["raw", "no-cook"],
  minutes: 5,
  photo: "halva.avif",
  ingredients: [
    {
      ingredient: "sunflower-seeds",
      amount: 100,
      note: { en: "raw", ru: "сырые" },
    },
    { ingredient: "honey", amount: 50 },
  ],
  en: {
    title: "Five-minute raw halva",
    summary:
      "Ground seeds and honey, two parts to one, pressed into a tub. A real halva with no cooking.",
    steps: [
      "Grind the sunflower seeds finely in a coffee grinder.",
      "Put them in a lidded container, add the honey and mix well.",
      "Press it down and keep it in the same container.",
    ],
    tips: [
      "Try sesame seeds instead of sunflower, with a little vanilla, or add some poppy seeds to the sunflower version.",
      "Keep the ratio of two parts seeds to one part honey.",
    ],
  },
  ru: {
    title: "Живая халва за 5 минут",
    summary:
      "Молотые семена и мед в пропорции два к одному. Настоящая халва без всякой варки.",
    steps: [
      "Мелко измельчите семечки в кофемолке.",
      "Пересыпьте их в контейнер с крышкой, добавьте мед и хорошо перемешайте.",
      "Утрамбуйте и храните халву в том же контейнере.",
    ],
    tips: [
      "Вместо подсолнечника можно взять кунжут и добавить немного ванили, а в подсолнечную халву — мак.",
      "Соблюдайте пропорцию: две части семян на одну часть меда.",
    ],
  },
} satisfies Recipe<IngredientId>;

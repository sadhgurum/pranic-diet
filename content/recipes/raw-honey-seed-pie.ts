import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "dessert",
  tags: ["raw", "no-cook"],
  minutes: 10,
  photo: "raw-honey-seed-pie.avif",
  ingredients: [
    { ingredient: "sunflower-seeds", amount: 105 },
    { ingredient: "honey", amount: 53 },
  ],
  en: {
    title: "Raw honey and seed pie",
    summary:
      "A dense, sweet slice of ground sunflower seeds and honey, a little like halva. Two ingredients, no baking.",
    steps: [
      "Grind the sunflower seeds in a coffee grinder or blender until fine.",
      "Mix them with the honey into a thick, even paste.",
      "Press the mixture firmly into a small dish or container and smooth the top.",
      "Cut into pieces to serve. Keep the rest covered in the same container.",
    ],
    tips: [
      "The rule is two parts seeds to one part honey by weight, so the recipe is easy to scale.",
      "An hour in the fridge makes it firmer and easier to slice.",
    ],
    variations: [
      "Try sesame seeds with a few drops of vanilla extract, or add a spoonful of poppy seeds to the sunflower seeds.",
    ],
  },
  ru: {
    title: "Сырой пирог из семечек и меда",
    summary:
      "Плотное сладкое лакомство из молотых семечек подсолнечника и меда, немного похожее на халву. Два ингредиента, без выпечки.",
    steps: [
      "Измельчите семечки в кофемолке или блендере в мелкую крошку.",
      "Смешайте их с медом до густой однородной массы.",
      "Плотно утрамбуйте массу в небольшую форму или контейнер и разровняйте сверху.",
      "Нарежьте на кусочки и подавайте. Остаток храните закрытым в том же контейнере.",
    ],
    tips: [
      "Пропорция по весу: две части семечек на одну часть меда, так что рецепт легко увеличить.",
      "После часа в холодильнике пирог станет тверже и будет лучше резаться.",
    ],
    variations: [
      "Попробуйте кунжут с несколькими каплями ванильного экстракта или добавьте к семечкам ложку мака.",
    ],
  },
} satisfies Recipe<IngredientId>;

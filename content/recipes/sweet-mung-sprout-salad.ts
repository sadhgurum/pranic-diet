import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "salad",
  tags: ["sprouts", "make-ahead", "raw", "no-cook"],
  minutes: 5,
  photo: "sweet-mung-sprout-salad.avif",
  ingredients: [
    { ingredient: "mung-sprouts", amount: 300 },
    {
      ingredient: "jaggery",
      amount: 50,
      note: { en: "grated", ru: "тертый" },
      substitutes: { europe: "cane-sugar", russia: "cane-sugar" },
    },
    {
      ingredient: "fresh-coconut",
      amount: 23,
      substitutes: {
        europe: "desiccated-coconut",
        russia: "desiccated-coconut",
      },
    },
    { ingredient: "ground-cardamom", amount: 0.5 },
  ],
  en: {
    title: "Sweet mung sprout salad",
    summary:
      "Fresh mung bean sprouts tossed with jaggery, coconut and cardamom. A sweet, crunchy salad that works for breakfast or as a snack.",
    steps: [
      "Sprout the mung beans a day ahead (see the recipe for sprouted mung beans).",
      "Put the sprouts in a bowl.",
      "Add the jaggery, coconut and cardamom and mix well. Taste and adjust the sweetness and spice.",
    ],
    tips: [
      "About 115 g of dry mung beans gives enough sprouts for this salad. Sprouting time is not included in the cooking time.",
      "Unrefined sugars suit this salad best: jaggery, cane sugar or coconut sugar rather than white sugar.",
    ],
  },
  ru: {
    title: "Сладкий салат из пророщенного маша",
    summary:
      "Свежие проростки маша с джаггери, кокосом и кардамоном. Сладкий хрустящий салат на завтрак или перекус.",
    steps: [
      "Прорастите маш за день до приготовления (см. рецепт пророщенного маша).",
      "Положите проростки в миску.",
      "Добавьте джаггери, кокос и кардамон и хорошо перемешайте. Попробуйте и при желании добавьте сладости или специй.",
    ],
    tips: [
      "Для этого салата хватит примерно 115 г сухого маша. Время проращивания в общее время не входит.",
      "Лучше всего подходит нерафинированный сахар: джаггери, тростниковый или кокосовый, а не белый.",
    ],
  },
} satisfies Recipe<IngredientId>;

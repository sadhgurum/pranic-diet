import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "sukku-coffee.jpg",
  category: "drink",
  tags: ["one-pot"],
  minutes: 8,
  ingredients: [
    {
      ingredient: "water",
      amount: 500,
    },
    {
      ingredient: "coriander-seeds",
      amount: 2,
    },
    {
      ingredient: "ground-cumin",
      amount: 0.7,
    },
    {
      ingredient: "ground-ginger",
      amount: 0.5,
    },
    {
      ingredient: "black-pepper",
      amount: 0.2,
    },
    {
      ingredient: "cane-sugar",
      suggestedAmount: 10,
      optional: true,
      substitutes: {
        india: "jaggery",
      },
    },
    {
      ingredient: "lemon-juice",
      suggestedAmount: 10,
      optional: true,
    },
  ],
  en: {
    title: "Sukku Coffee",
    summary:
      "A warm drink with ground coriander, ginger, cumin and a little black pepper.",
    steps: [
      "Bring the water to the boil. Stir in the ground spices and simmer gently for two minutes.",
      "Strain through a fine tea strainer or a clean cloth. Add cane sugar or jaggery and lemon juice to taste, if using.",
    ],
    variations: [
      "For a longer brew, dry-toast whole coriander seeds, then crush them with cumin seeds and peppercorns. Simmer with grated fresh ginger and a pinch of cardamom for 20 minutes. Strain and sweeten with jaggery.",
    ],
  },
  ru: {
    title: "Сукку-кофе",
    summary:
      "Теплый напиток с молотым кориандром, имбирем, зирой и щепоткой черного перца.",
    steps: [
      "Доведите воду до кипения. Всыпьте молотые специи и варите две минуты на слабом огне.",
      "Процедите через мелкое ситечко или чистую ткань. По желанию добавьте тростниковый сахар или джаггери и лимонный сок по вкусу.",
    ],
    variations: [
      "Для более насыщенного напитка прогрейте семена кориандра на сухой сковороде и растолките вместе с зирой и горошинами черного перца. Варите с тертым свежим имбирем и щепоткой кардамона 20 минут на слабом огне. Процедите и добавьте джаггери по вкусу.",
    ],
  },
} satisfies Recipe<IngredientId>;

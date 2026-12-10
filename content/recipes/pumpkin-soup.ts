import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "soup",
  tags: ["one-pot"],
  minutes: 15,
  photo: "soup2.avif",
  ingredients: [
    {
      ingredient: "pumpkin",
      amount: 245,
      note: { en: "peeled and diced", ru: "очищенная, кубиками" },
    },
    { ingredient: "ghee", amount: 7.5 },
    { ingredient: "mustard-seeds", amount: 0.7 },
    {
      ingredient: "ginger",
      amount: 4.5,
      note: { en: "grated", ru: "тертый" },
    },
    { ingredient: "turmeric", amount: 0.5 },
    { ingredient: "black-pepper", amount: 0.5 },
    { ingredient: "nutmeg", amount: 0.5 },
    { ingredient: "salt", amount: 5 },
    { ingredient: "boiling-water", amount: 440 },
    { ingredient: "cream", amount: 44, optional: true },
    { ingredient: "pumpkin-seeds", amount: 26 },
    {
      ingredient: "coriander",
      amount: 10,
      note: { en: "chopped", ru: "рубленая" },
    },
  ],
  en: {
    title: "Pumpkin soup",
    summary:
      "A bright, velvety soup that is ready in a quarter of an hour. Raw pumpkin is blended first, so it needs only a short simmer.",
    steps: [
      "Blend the pumpkin to a smooth purée, adding a splash of the water if the blender needs it.",
      "Warm the ghee in a pot and fry the mustard seeds and ginger for about 20 seconds.",
      "Add the pumpkin purée, turmeric, pepper, nutmeg and salt, pour in the boiling water and simmer for 2 to 3 minutes.",
      "Take off the heat and blend until silky. Stir in the cream, if using.",
      "Serve topped with the pumpkin seeds and coriander.",
    ],
  },
  ru: {
    title: "Тыквенный суп",
    summary:
      "Яркий бархатистый суп за четверть часа. Сырую тыкву сначала пюрируют, поэтому варить ее почти не нужно.",
    steps: [
      "Измельчите тыкву в блендере в гладкое пюре; если нужно, добавьте немного воды.",
      "Разогрейте в кастрюле топленое масло и обжарьте горчицу и имбирь около 20 секунд.",
      "Добавьте тыквенное пюре, куркуму, перец, мускатный орех и соль, залейте кипятком и варите 2–3 минуты.",
      "Снимите с огня и взбейте блендером до гладкости. По желанию добавьте сливки.",
      "Подавайте с тыквенными семечками и кинзой.",
    ],
  },
} satisfies Recipe<IngredientId>;

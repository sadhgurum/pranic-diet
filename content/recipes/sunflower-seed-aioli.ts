import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "sauce",
  tags: ["raw", "no-cook"],
  minutes: 10,
  photo: "aiolli.avif",
  ingredients: [
    {
      ingredient: "sunflower-seeds",
      amount: 38,
      note: { en: "raw", ru: "сырые" },
    },
    { ingredient: "coriander", amount: 7 },
    { ingredient: "soy-sauce", amount: 14 },
    { ingredient: "lemon-juice", amount: 14 },
    { ingredient: "garlic", amount: 2.5 },
  ],
  en: {
    title: "Sunflower seed aioli",
    summary:
      "A thick, garlicky spread made from raw sunflower seeds instead of eggs and oil. Lovely on crispbread.",
    steps: [
      "Grind the sunflower seeds to a fine flour in a coffee grinder.",
      "Blend the coriander, soy sauce, lemon juice and garlic until smooth.",
      "Mix the ground seeds into the green sauce until you have a thick paste.",
    ],
    tips: [
      "Choose a naturally brewed soy sauce in a glass bottle.",
      "It works as a sauce or as a seed pâté; almost everyone likes it.",
    ],
  },
  ru: {
    title: "Айоли из семечек",
    summary:
      "Густой чесночный соус из сырых семечек подсолнечника, без яиц и масла. Отлично с хлебцами.",
    steps: [
      "Измельчите семечки в кофемолке в муку.",
      "Взбейте в блендере кинзу, соевый соус, лимонный сок и чеснок.",
      "Смешайте молотые семечки с зеленым соусом до густой пасты.",
    ],
    tips: [
      "Берите соевый соус естественного брожения в стеклянной бутылке.",
      "Это и соус, и паштет из семечек, он нравится почти всем.",
    ],
  },
} satisfies Recipe<IngredientId>;

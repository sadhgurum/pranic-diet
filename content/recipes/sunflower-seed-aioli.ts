import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "snack",
  tags: ["raw"],
  minutes: 10,
  photo: "aiolli.jpg",
  ingredients: [
    {
      ingredient: "sunflower-seeds",
      amount: 38,
      note: { en: "raw", ru: "сырые" },
    },
    { ingredient: "coriander", amount: 7 },
    { ingredient: "soy-sauce", amount: 14 },
    { ingredient: "lemon-juice", amount: 14 },
    {
      ingredient: "ginger",
      amount: 2,
      note: { en: "peeled, grated", ru: "очищенный, тертый" },
    },
  ],
  en: {
    title: "Sunflower seed spread",
    summary:
      "A thick spread made from raw sunflower seeds, coriander, lemon and ginger. Lovely on crispbread.",
    steps: [
      "Grind the sunflower seeds to a fine flour in a coffee grinder.",
      "Blend the coriander, soy sauce, lemon juice and ginger until smooth.",
      "Mix the ground seeds into the green sauce until you have a thick paste.",
    ],
    tips: [
      "Choose a naturally brewed soy sauce in a glass bottle.",
      "It works as a sauce or as a seed pâté; almost everyone likes it.",
    ],
  },
  ru: {
    title: "Паста из семечек",
    summary:
      "Густая паста из сырых семечек подсолнечника с кинзой, лимоном и имбирем. Отлично с хлебцами.",
    steps: [
      "Измельчите семечки в кофемолке в муку.",
      "Взбейте в блендере кинзу, соевый соус, лимонный сок и имбирь.",
      "Смешайте молотые семечки с зеленым соусом до густой пасты.",
    ],
    tips: [
      "Берите соевый соус естественного брожения в стеклянной бутылке.",
      "Это и соус, и паштет из семечек, он нравится почти всем.",
    ],
  },
} satisfies Recipe<IngredientId>;

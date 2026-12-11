import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "apple-and-almond-porridge.jpg",
  category: "breakfast",
  tags: ["no-cook", "make-ahead"],
  minutes: 10,
  ingredients: [
    {
      ingredient: "apple",
      amount: 250,
    },
    {
      ingredient: "fresh-coconut",
      amount: 40,
      substitutes: {
        europe: "desiccated-coconut",
        russia: "desiccated-coconut",
      },
    },
    {
      ingredient: "water",
      amount: 100,
    },
    {
      ingredient: "almonds",
      amount: 70,
    },
    {
      ingredient: "dates",
      amount: 32,
    },
    {
      ingredient: "honey",
      amount: 21,
    },
    {
      ingredient: "vanilla-extract",
      amount: 1,
      optional: true,
    },
    {
      ingredient: "cinnamon",
      amount: 0.4,
    },
  ],
  en: {
    title: "Apple and Almond Porridge",
    summary:
      "Soak the almonds overnight, then blend them with apples, coconut, dates and a little honey.",
    steps: [
      "Cover the almonds with water and soak overnight in the fridge. Drain and slip off the skins if they loosen easily.",
      "Core and chop the apples and pit the dates. Blend with the almonds, coconut, honey, vanilla if using and cinnamon. Pour in just enough of the measured water for a thick, smooth porridge.",
      "Spoon into bowls. If you like, finish with a little grated coconut or chopped almonds.",
    ],
  },
  ru: {
    title: "Яблочная каша с миндалем",
    summary:
      "Замочите миндаль на ночь, а утром взбейте его с яблоками, кокосом, финиками и небольшим количеством меда.",
    steps: [
      "Залейте миндаль водой и оставьте на ночь в холодильнике. Слейте воду и снимите кожицу, если она легко отходит.",
      "Удалите сердцевину у яблок, нарежьте их и выньте косточки из фиников. Взбейте все вместе с миндалем, кокосом, медом, корицей и, по желанию, ванилью. Подливайте отмеренную воду понемногу до густой однородной консистенции.",
      "Разложите по тарелкам. По желанию посыпьте тертым кокосом или рубленым миндалем.",
    ],
  },
} satisfies Recipe<IngredientId>;

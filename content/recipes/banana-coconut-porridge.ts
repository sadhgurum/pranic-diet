import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  category: "breakfast",
  tags: ["no-cook"],
  minutes: 10,
  photo: "banana-coconut-porridge.avif",
  ingredients: [
    { ingredient: "banana", amount: 420, note: { en: "ripe", ru: "спелые" } },
    {
      ingredient: "fresh-coconut",
      amount: 84,
      substitutes: {
        europe: "desiccated-coconut",
        russia: "desiccated-coconut",
      },
    },
    {
      ingredient: "peanuts",
      amount: 50,
      note: { en: "roasted", ru: "жареный" },
    },
    { ingredient: "honey", amount: 42 },
  ],
  en: {
    title: "Banana and coconut porridge",
    summary:
      "A thick, sweet porridge blended from ripe bananas, coconut and peanuts. No cooking, and filling enough to carry you to lunch.",
    steps: [
      "Peel the bananas and break them into pieces.",
      "Put the bananas, coconut, peanuts and honey in a blender.",
      "Blend until smooth and thick. Taste and add a little more honey if you like it sweeter.",
      "Spoon into bowls and eat straight away.",
    ],
    tips: [
      "If you use desiccated coconut, add 2 to 3 tablespoons of water while blending so the porridge stays soft.",
      "The riper the bananas, the less honey you need.",
    ],
    variations: [
      "For a date-sweetened bowl, blend in a few soft, pitted dates and reduce the honey to taste. Add a splash of water if the porridge gets too thick.",
    ],
  },
  ru: {
    title: "Бананово-кокосовая каша",
    summary:
      "Густая сладкая каша из спелых бананов, кокоса и арахиса, приготовленная в блендере. Варить не нужно, а сытости хватает до обеда.",
    steps: [
      "Очистите бананы и разломите их на кусочки.",
      "Сложите в блендер бананы, кокос, арахис и мед.",
      "Взбейте до гладкой густой массы. Попробуйте и, если хочется слаще, добавьте еще немного меда.",
      "Разложите по тарелкам и сразу подавайте.",
    ],
    tips: [
      "Если берете кокосовую стружку, добавьте при взбивании 2–3 ст. л. воды, чтобы каша получилась мягкой.",
      "Чем спелее бананы, тем меньше нужно меда.",
    ],
    variations: [
      "Чтобы подсластить кашу финиками, взбейте ее с несколькими мягкими финиками без косточек и добавьте меньше меда. Если каша получится слишком густой, подлейте немного воды.",
    ],
  },
} satisfies Recipe<IngredientId>;

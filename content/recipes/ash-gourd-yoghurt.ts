import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "ash-gourd-yoghurt.jpg",
  category: "side",
  tags: ["no-cook"],
  minutes: 10,
  ingredients: [
    {
      ingredient: "ash-gourd",
      amount: 120,
      substitutes: {
        europe: "cucumber",
        russia: "cucumber",
      },
    },
    {
      ingredient: "yoghurt",
      amount: 120,
    },
    {
      ingredient: "ginger",
      amount: 3,
    },
    {
      ingredient: "coriander",
      amount: 5,
    },
    {
      ingredient: "curry-leaves",
      amount: 1,
      optional: true,
    },
    {
      ingredient: "salt",
      suggestedAmount: 1,
    },
    {
      ingredient: "black-pepper",
      suggestedAmount: 0.3,
    },
  ],
  en: {
    title: "Ash Gourd and Yoghurt",
    summary:
      "A cool yoghurt side with grated ash gourd, ginger and fresh coriander.",
    steps: [
      "Peel and deseed the ash gourd. Finely grate it and squeeze out the excess liquid. If using cucumber, grate and drain it the same way.",
      "Mix the grated vegetable with the yoghurt, grated ginger and chopped coriander. Add finely sliced curry leaves, if using, and season with salt and black pepper.",
    ],
    variations: [
      "For a toasted mustard dressing, heat a little oil and let mustard seeds pop in it. If using split urad dal, fry it until golden, then sizzle the curry leaves briefly. Let the dressing cool a little before stirring it through the yoghurt.",
    ],
  },
  ru: {
    title: "Восковая тыква с йогуртом",
    summary: "Тертая восковая тыква с йогуртом, имбирем и свежей кинзой.",
    steps: [
      "Очистите восковую тыкву и удалите семена. Мелко натрите и отожмите лишний сок. Если используете огурец, натрите и отожмите его так же.",
      "Смешайте тертую тыкву или огурец с йогуртом, тертым имбирем и рубленой кинзой. По желанию добавьте тонко нарезанные листья карри. Посолите и поперчите.",
    ],
    variations: [
      "Для горчичной заправки прогрейте зерна горчицы в небольшом количестве масла, пока они не начнут потрескивать. По желанию поджарьте урад-дал до золотистого цвета и ненадолго добавьте листья карри. Дайте заправке немного остыть, затем вмешайте ее в йогурт.",
    ],
  },
} satisfies Recipe<IngredientId>;

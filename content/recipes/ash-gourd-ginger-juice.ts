import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "ash-gourd-ginger-juice.jpg",
  category: "drink",
  tags: ["raw", "no-cook"],
  minutes: 15,
  ingredients: [
    {
      ingredient: "ash-gourd",
      amount: 500,
    },
    {
      ingredient: "ginger",
      amount: 5,
    },
    {
      ingredient: "lime-juice",
      amount: 15,
    },
    {
      ingredient: "sugar",
      suggestedAmount: 15,
      optional: true,
    },
  ],
  en: {
    title: "Ash Gourd and Ginger Juice",
    summary:
      "Fresh ash gourd juice with a little ginger and a squeeze of lime.",
    steps: [
      "Peel and deseed the ash gourd. Grate it with the ginger, then press through a fine sieve or a clean muslin cloth to collect the juice.",
      "Stir in the lime juice and add sugar to taste, if using. Pour into glasses and serve straight away.",
    ],
    variations: [
      "If you have a juicer, run the peeled gourd and ginger through it, then add the lime.",
    ],
  },
  ru: {
    title: "Сок из восковой тыквы с имбирем",
    summary: "Свежевыжатый сок восковой тыквы с имбирем и соком лайма.",
    steps: [
      "Очистите восковую тыкву и удалите семена. Натрите мякоть и имбирь, затем отожмите сок через мелкое сито или чистую марлю.",
      "Добавьте сок лайма и по желанию сахар. Перемешайте, разлейте по стаканам и сразу подавайте.",
    ],
    variations: [
      "Если у вас есть соковыжималка, пропустите через нее очищенную тыкву и имбирь, затем добавьте сок лайма.",
    ],
  },
} satisfies Recipe<IngredientId>;

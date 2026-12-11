import type { Recipe } from "../../src/domain/types.ts";
import type { IngredientId } from "../ingredients.ts";

export default {
  photo: "sprouted-mung-beans.jpg",
  category: "snack",
  tags: ["sprouts", "make-ahead", "raw", "no-cook"],
  minutes: 5,
  ingredients: [
    {
      ingredient: "mung-beans",
      amount: 50,
      note: { en: "whole", ru: "цельный" },
    },
    { ingredient: "water", amount: 250 },
  ],
  en: {
    title: "Sprouted mung beans",
    summary:
      "Crunchy, fresh mung bean sprouts grown at home in a damp cloth. Eat them as a snack or add them to salads.",
    steps: [
      "Rinse the mung beans, cover them with the water and leave to soak overnight.",
      "In the morning, drain and rinse them well.",
      "Wrap them in a clean, damp cotton cloth, tie it loosely and leave in a warm place for 8 to 10 hours or overnight.",
      "When the sprouts are 0.5 to 1 cm long, they are ready. Rinse them once more and eat, or keep them in a closed container in the fridge for up to two days.",
    ],
    tips: [
      "Soaking and sprouting time is not included in the cooking time; the hands-on work takes only a few minutes.",
      "Very short sprouts can be hard to digest, and long ones lose flavour, so aim for 0.5 to 1 cm.",
      "Dry beans grow to about two and a half times their weight once sprouted.",
      "Sprinkle with lemon juice and a pinch of salt for a quick snack.",
    ],
  },
  ru: {
    title: "Пророщенный маш",
    summary:
      "Хрустящие свежие проростки маша, выращенные дома во влажной ткани. Ешьте их как перекус или добавляйте в салаты.",
    steps: [
      "Промойте маш, залейте водой и оставьте на ночь.",
      "Утром слейте воду и хорошо промойте фасоль.",
      "Заверните ее в чистую влажную хлопковую ткань, свободно завяжите и оставьте в теплом месте на 8–10 часов или на ночь.",
      "Когда ростки достигнут 0,5–1 см, маш готов. Еще раз промойте его и ешьте или храните в закрытом контейнере в холодильнике до двух дней.",
    ],
    tips: [
      "Время замачивания и проращивания в общее время не входит, руками вы работаете всего несколько минут.",
      "Слишком короткие ростки хуже усваиваются, а длинные теряют вкус, поэтому ориентируйтесь на 0,5–1 см.",
      "После проращивания сухая фасоль увеличивается в весе примерно в два с половиной раза.",
      "Для быстрого перекуса сбрызните проростки лимонным соком и посолите.",
    ],
  },
} satisfies Recipe<IngredientId>;

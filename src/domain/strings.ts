import type { ArticleTag, Category, Language, Region, Tag } from "./types.ts";

export const SITE_NAME = "Pranic Diet";

/** Interface text, per Language. Shared by the build and the browser. */
export interface Strings {
  readonly tagline: string;
  readonly nav: {
    readonly recipes: string;
    readonly articles: string;
    readonly about: string;
  };
  readonly languageName: string;
  readonly chooseLanguage: string;
  readonly region: string;
  readonly allRegions: string;
  readonly regions: Readonly<Record<Region, string>>;
  readonly categories: Readonly<Record<Category, string>>;
  readonly tags: Readonly<Record<Tag, string>>;
  readonly searchPlaceholder: string;
  readonly searchLabel: string;
  readonly articleSearchLabel: string;
  readonly articleNoResults: string;
  readonly allCategories: string;
  readonly filterTags: string;
  readonly noResults: string;
  readonly minutes: (count: number) => string;
  readonly servings: string;
  readonly fewerServings: string;
  readonly moreServings: string;
  readonly ingredients: string;
  readonly nutrition: string;
  readonly nutritionEstimate: string;
  readonly calories: string;
  readonly protein: string;
  readonly fat: string;
  readonly carbs: string;
  readonly method: string;
  readonly tips: string;
  readonly variations: string;
  readonly optional: string;
  readonly insteadOf: (name: string) => string;
  readonly substituteIn: (region: string, name: string) => string;
  readonly negativeNotice: (names: readonly string[]) => string;
  readonly pranicLink: string;
  readonly quickRecipes: string;
  readonly browseByCategory: string;
  readonly allRecipes: string;
  readonly allArticles: string;
  readonly articleSort: string;
  readonly articleTags: Readonly<Record<ArticleTag, string>>;
  readonly articleTopics: string;
  readonly newestFirst: string;
  readonly oldestFirst: string;
  readonly readMore: string;
  readonly footerMadeBy: string;
  readonly footerLicence: string;
  readonly notFound: string;
  readonly notFoundText: string;
  readonly backHome: string;
}

/** Joins names as a sentence list: "a, b and c". */
const list = (language: Language, names: readonly string[]): string =>
  new Intl.ListFormat(language, { type: "conjunction" }).format(names);

const EN: Strings = {
  tagline: "Quick, simple vegetarian food that leaves you light and alert.",
  nav: { recipes: "Recipes", articles: "Articles", about: "About" },
  languageName: "English",
  chooseLanguage: "Choose Language",
  region: "Region",
  allRegions: "All regions",
  regions: { india: "India", europe: "Europe", russia: "Russia" },
  categories: {
    breakfast: "Breakfast",
    main: "Mains",
    soup: "Soups",
    salad: "Salads",
    side: "Sides",
    sauce: "Sauces",
    snack: "Snacks",
    dessert: "Desserts",
    drink: "Drinks",
  },
  tags: {
    raw: "raw",
    "no-cook": "no cooking",
    sprouts: "sprouts",
    "one-pot": "one pot",
    "make-ahead": "make ahead",
    vegan: "vegan",
    "gluten-free": "gluten-free",
    "nut-free": "nut-free",
    "under-15-min": "under 15 min",
    "under-30-min": "under 30 min",
  },
  searchPlaceholder: "Search recipes or ingredients",
  searchLabel: "Search",
  articleSearchLabel: "Search articles",
  articleNoResults: "No articles match. Try fewer words or another topic.",
  allCategories: "All",
  filterTags: "Recipe tags",
  noResults: "No recipes match. Try fewer words or another Region.",
  minutes: (count) => `${String(count)} min`,
  servings: "Servings",
  fewerServings: "Fewer servings",
  moreServings: "More servings",
  ingredients: "Ingredients",
  nutrition: "Nutrition per Serving",
  nutritionEstimate: "Estimated",
  calories: "Calories",
  protein: "Protein",
  fat: "Fat",
  carbs: "Carbohydrates",
  method: "Method",
  tips: "Tips",
  variations: "Variations",
  optional: "optional",
  insteadOf: (name) => `instead of ${name}`,
  substituteIn: (region, name) => `in ${region}: ${name}`,
  negativeNotice: (names) =>
    names.length === 1
      ? `Contains ${list("en", names)}, which is not pranic. You can leave it out.`
      : `Contains ${list("en", names)}, which are not pranic. You can leave them out.`,
  pranicLink: "Why?",
  quickRecipes: "Ready in 15 minutes",
  browseByCategory: "Browse by Category",
  allRecipes: "All recipes",
  allArticles: "All articles",
  articleSort: "Sort Articles by Date",
  articleTags: {
    "pranic-food": "Pranic Food",
    nutrition: "Nutrition",
    digestion: "Digestion",
    cooking: "Cooking",
    ingredients: "Ingredients",
    hydration: "Hydration",
  },
  articleTopics: "Article Topics",
  newestFirst: "Newest First",
  oldestFirst: "Oldest First",
  readMore: "Read",
  footerMadeBy:
    "Made by Isha volunteers. Not an official Isha Foundation site.",
  footerLicence: "Code and content under the MIT licence.",
  notFound: "Page not found",
  notFoundText: "This page does not exist, or it has moved.",
  backHome: "Back to the home page",
};

const RU: Strings = {
  tagline: "Быстрая и простая вегетарианская еда, после которой легко и бодро.",
  nav: { recipes: "Рецепты", articles: "Статьи", about: "О сайте" },
  languageName: "Русский",
  chooseLanguage: "Выбрать язык",
  region: "Регион",
  allRegions: "Все регионы",
  regions: { india: "Индия", europe: "Европа", russia: "Россия" },
  categories: {
    breakfast: "Завтраки",
    main: "Основные блюда",
    soup: "Супы",
    salad: "Салаты",
    side: "Гарниры",
    sauce: "Соусы",
    snack: "Закуски",
    dessert: "Десерты",
    drink: "Напитки",
  },
  tags: {
    raw: "сыроедение",
    "no-cook": "без варки",
    sprouts: "проростки",
    "one-pot": "в одной кастрюле",
    "make-ahead": "можно заранее",
    vegan: "веганское",
    "gluten-free": "без глютена",
    "nut-free": "без орехов",
    "under-15-min": "до 15 минут",
    "under-30-min": "до 30 минут",
  },
  searchPlaceholder: "Найти рецепт или продукт",
  searchLabel: "Поиск",
  articleSearchLabel: "Поиск статей",
  articleNoResults:
    "Ничего не нашлось. Попробуйте меньше слов или другую тему.",
  allCategories: "Все",
  filterTags: "Теги рецептов",
  noResults: "Ничего не нашлось. Попробуйте меньше слов или другой регион.",
  minutes: (count) => `${String(count)} мин`,
  servings: "Порции",
  fewerServings: "Меньше порций",
  moreServings: "Больше порций",
  ingredients: "Ингредиенты",
  nutrition: "Пищевая ценность на порцию",
  nutritionEstimate: "примерно",
  calories: "Калории",
  protein: "Белки",
  fat: "Жиры",
  carbs: "Углеводы",
  method: "Приготовление",
  tips: "Советы",
  variations: "Варианты приготовления",
  optional: "по желанию",
  insteadOf: (name) => `в оригинале: ${name}`,
  substituteIn: (region, name) => `${region}: ${name}`,
  negativeNotice: (names) =>
    names.length === 1
      ? `Содержит: ${list("ru", names)}. Это не пранический продукт, его можно не добавлять.`
      : `Содержит: ${list("ru", names)}. Это не пранические продукты, их можно не добавлять.`,
  pranicLink: "Почему?",
  quickRecipes: "Готово за 15 минут",
  browseByCategory: "Категории рецептов",
  allRecipes: "Все рецепты",
  allArticles: "Все статьи",
  articleSort: "Сортировать статьи по дате",
  articleTags: {
    "pranic-food": "Праническая пища",
    nutrition: "Питание",
    digestion: "Пищеварение",
    cooking: "Приготовление",
    ingredients: "Ингредиенты",
    hydration: "Вода",
  },
  articleTopics: "Темы статей",
  newestFirst: "Сначала новые",
  oldestFirst: "Сначала старые",
  readMore: "Читать",
  footerMadeBy: "Сделано волонтерами Иши. Это не официальный сайт Фонда Иша.",
  footerLicence: "Код и тексты под лицензией MIT.",
  notFound: "Страница не найдена",
  notFoundText: "Такой страницы нет, или она переехала.",
  backHome: "На главную",
};

export const STRINGS: Readonly<Record<Language, Strings>> = { en: EN, ru: RU };

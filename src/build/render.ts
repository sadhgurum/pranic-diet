import type { Language } from "../domain/types.ts";
import { CATEGORIES, LANGUAGES } from "../domain/types.ts";
import { inCategory } from "./cards.ts";
import type { PageContent, PageContext } from "./layout.ts";
import { layout } from "./layout.ts";
import type { Site } from "./model.ts";
import { recipeSearchWords } from "./model.ts";
import {
  articlePage,
  articlesPage,
  categoryPage,
  homePage,
  notFoundPage,
  recipesPage,
  rootPage,
} from "./pages.ts";
import { recipePage } from "./recipe-page.ts";

export type Pages = Map<string, string>;

const addLanguagePages = (
  site: Site,
  language: Language,
  pages: Pages,
): void => {
  const add = (
    path: string,
    render: (context: PageContext) => PageContent,
  ): void => {
    const context = { site, language, path };
    pages.set(
      `${language}/${path}index.html`,
      layout(context, render(context)),
    );
  };
  add("", homePage);
  add("recipes/", recipesPage);
  add("articles/", articlesPage);
  for (const category of CATEGORIES) {
    if (inCategory(site, category).length === 0) continue;
    add(`categories/${category}/`, (context) =>
      categoryPage(context, category),
    );
  }
  for (const entry of site.recipes) {
    add(`recipes/${entry.slug}/`, (context) => recipePage(context, entry));
  }
  for (const article of site.articles.filter(
    (file) => file.language === language,
  )) {
    add(`articles/${article.slug}/`, (context) =>
      articlePage(context, article),
    );
  }
  for (const page of site.pages.filter(
    (file) => file.language === language && file.slug !== "home",
  )) {
    add(`${page.slug}/`, (context) => articlePage(context, page));
  }
};

/** The data file the browser searches, and anyone may reuse. */
export const recipesJson = (site: Site): unknown =>
  site.recipes.map((entry) => ({
    slug: entry.slug,
    category: entry.recipe.category,
    minutes: entry.recipe.minutes,
    tags: entry.tags,
    regions: entry.regions,
    negative: entry.negative,
    ingredients: entry.recipe.ingredients,
    ...Object.fromEntries(
      LANGUAGES.map((language) => [
        language,
        {
          title: entry.recipe[language].title,
          summary: entry.recipe[language].summary,
          words: recipeSearchWords(entry, site.ingredients, language),
        },
      ]),
    ),
  }));

/** Every generated file, keyed by its path in the output folder. */
export const renderSite = (site: Site): Pages => {
  const pages: Pages = new Map();
  for (const language of LANGUAGES) addLanguagePages(site, language, pages);
  pages.set("index.html", rootPage(site));
  pages.set("404.html", notFoundPage(site));
  pages.set("data/recipes.json", `${JSON.stringify(recipesJson(site))}\n`);
  return pages;
};

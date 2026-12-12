import { SITE_NAME, STRINGS } from "../domain/strings.ts";
import type { Category, Language } from "../domain/types.ts";
import {
  ARTICLE_TAGS,
  AUTHORED_TAGS,
  CATEGORIES,
  DERIVED_TAGS,
} from "../domain/types.ts";
import { inCategory, recipeGrid } from "./cards.ts";
import type { SafeHtml } from "./html.ts";
import { html, raw } from "./html.ts";
import type { PageContent, PageContext } from "./layout.ts";
import {
  addedDate,
  choicePicker,
  pageUrl,
  siteUrl,
  socialMetadata,
} from "./layout.ts";
import type { RecipeEntry, Site } from "./model.ts";
import { findArticle } from "./model.ts";
import type { ArticleFile } from "./load.ts";

const QUICK_ON_HOME = 6;
const DEFAULT_HOME_FEATURE = "namaste-buckwheat";
const searchForm = (context: PageContext, live = false): SafeHtml => {
  const strings = STRINGS[context.language];
  return html`<form class="search" role="search" action="${pageUrl(context.site, context.language, "recipes/")}" method="get">
    <label class="visually-hidden" for="search-input">${strings.searchLabel}</label>
    <input id="search-input" type="search" name="q" placeholder="${strings.searchPlaceholder}" autocomplete="off" data-search-input>
    ${live ? "" : html`<button type="submit" class="button">${strings.searchLabel}</button>`}
  </form>`;
};

const categoryTiles = (context: PageContext): SafeHtml => {
  const { site, language } = context;
  const strings = STRINGS[language];
  return html`<ul class="category-tiles">${CATEGORIES.filter(
    (category) => inCategory(site, category).length > 0,
  ).map(
    (category) =>
      html`<li><a class="category-tile placeholder-${category}" href="${pageUrl(site, language, `categories/${category}/`)}"><span class="category-name">${strings.categories[category]}</span><span class="count">${inCategory(site, category).length}</span></a></li>`,
  )}</ul>`;
};

const articleSource = (article: ArticleFile): string =>
  `articles/${article.slug}.${article.language}.md`;

const articleTopics = (
  context: PageContext,
  article: ArticleFile,
  linked: boolean,
): SafeHtml => {
  const { site, language } = context;
  const labels = STRINGS[language].articleTags;
  return html`<span class="article-topics">${article.tags.map((tag) =>
    linked
      ? html`<a class="article-topic" href="${pageUrl(site, language, `articles/?tag=${tag}`)}">${labels[tag]}</a>`
      : html`<span class="article-topic">${labels[tag]}</span>`,
  )}</span>`;
};

const articleList = (
  context: PageContext,
  articles: readonly ArticleFile[],
): SafeHtml =>
  html`<ul class="article-list">${articles.map(
    (article) =>
      html`<li data-article-topics="${article.tags.join(" ")}"><a href="${pageUrl(context.site, context.language, `articles/${article.slug}/`)}">
        ${article.photo === undefined ? "" : html`<img class="article-thumbnail" src="${siteUrl(context.site, `photos/${article.photo}`)}" alt="" loading="lazy" decoding="async">`}
        <div class="article-preview">
          <h3>${article.title}</h3>
          ${article.summary === "" ? "" : html`<p>${article.summary}</p>`}
          <div class="article-metadata">${articleTopics(context, article, false)}${addedDate(context, articleSource(article))}</div>
        </div>
      </a></li>`,
  )}</ul>`;

const articlesIn = (site: Site, language: Language): readonly ArticleFile[] =>
  site.articles
    .filter((article) => article.language === language)
    .toSorted((a, b) => a.order - b.order || a.title.localeCompare(b.title));

const homeFeature = (
  context: PageContext,
  { slug, recipe }: RecipeEntry,
): SafeHtml => {
  const { site, language } = context;
  if (recipe.photo === undefined) return html``;
  return html`<a class="hero-feature" href="${pageUrl(site, language, `recipes/${slug}/`)}">
    <img src="${siteUrl(site, `photos/${recipe.photo}`)}" alt="" fetchpriority="high">
    <span class="feature-caption"><span>${recipe[language].title}</span><span aria-hidden="true">↗</span></span>
  </a>`;
};

/** The home page: introduction, search, Categories, quick Recipes, Articles. */
export const homePage = (context: PageContext): PageContent => {
  const { site, language } = context;
  const strings = STRINGS[language];
  const intro = findArticle(site.pages, "home", language);
  const features = site.recipes.filter(
    ({ recipe }) => recipe.photo !== undefined,
  );
  const fallback =
    features.find(({ slug }) => slug === DEFAULT_HOME_FEATURE) ?? features[0];
  const quick = site.recipes
    .filter((entry) => entry.tags.includes("under-15-min"))
    // Dishes with a photo first: the home page should show food, not placeholders.
    .toSorted(
      (a, b) =>
        Number(b.recipe.photo !== undefined) -
        Number(a.recipe.photo !== undefined),
    )
    .slice(0, QUICK_ON_HOME);
  return {
    title: SITE_NAME,
    description: strings.siteDescription,
    body: html`<section class="hero">
      <div class="container hero-inner">
        <div class="hero-copy">
          <h1>${intro?.title ?? SITE_NAME}</h1>
          <div class="hero-text">${raw(intro?.html ?? html`<p>${strings.tagline}</p>`.value)}</div>
          ${searchForm(context)}
        </div>
        ${fallback === undefined ? "" : homeFeature(context, fallback)}
        ${features.length > 1 ? html`<template data-home-features>${features.map((feature) => homeFeature(context, feature))}</template>` : ""}
      </div>
    </section>
    <section class="container section">
      <h2>${strings.browseByCategory}</h2>
      ${categoryTiles(context)}
    </section>
    ${quick.length === 0 ? "" : html`<section class="container section"><div class="section-heading"><h2>${strings.quickRecipes}</h2><a class="text-link" href="${pageUrl(site, language, "recipes/")}">${strings.allRecipes} <span aria-hidden="true">↗</span></a></div>${recipeGrid(context, quick)}</section>`}
    <section class="section band"><div class="container"><div class="section-heading"><h2>${strings.nav.articles}</h2><a class="text-link" href="${pageUrl(site, language, "articles/")}">${strings.allArticles} <span aria-hidden="true">↗</span></a></div>${articleList(context, articlesIn(site, language).slice(0, 4))}</div></section>`,
  };
};
const filterChips = (context: PageContext): SafeHtml => {
  const strings = STRINGS[context.language];
  const { recipes } = context.site;
  const tags = [...DERIVED_TAGS, ...AUTHORED_TAGS]
    .map((tag) => ({
      tag,
      count: recipes.filter((entry) => entry.tags.includes(tag)).length,
    }))
    .filter(({ count }) => count > 0);
  const categories = CATEGORIES.map((category) => ({
    category,
    count: inCategory(context.site, category).length,
  })).filter(({ count }) => count > 0);
  return html`<div class="filters" data-filters>
    ${searchForm(context, true)}
    <div class="chips" role="group" aria-label="${strings.browseByCategory}">
      <button type="button" class="chip" data-category-filter="" aria-pressed="true">${strings.allCategories} <span class="count">${recipes.length}</span></button>
      ${categories.map(({ category, count }) => html`<button type="button" class="chip" data-category-filter="${category}" aria-pressed="false">${strings.categories[category]} <span class="count placeholder-${category}">${count}</span></button>`)}
    </div>
    <div class="chips" role="group" aria-label="${strings.filterTags}">
      ${tags.map(({ tag, count }) => html`<button type="button" class="chip chip-tag" data-tag-filter="${tag}" aria-pressed="false">${strings.tags[tag]} <span class="count">${count}</span></button>`)}
    </div>
  </div>`;
};

/** Every Recipe, with search and filters. */
export const recipesPage = (context: PageContext): PageContent => {
  const strings = STRINGS[context.language];
  return {
    title: strings.allRecipes,
    description: strings.siteDescription,
    body: html`<div class="container section">
      <h1>${strings.allRecipes}</h1>
      ${filterChips(context)}
      ${recipeGrid(context, context.site.recipes)}
    </div>`,
  };
};

/** The Recipes of one Category. */
export const categoryPage = (
  context: PageContext,
  category: Category,
): PageContent => {
  const strings = STRINGS[context.language];
  return {
    title: strings.categories[category],
    description: strings.siteDescription,
    body: html`<div class="container section">
      <p class="eyebrow"><a href="${pageUrl(context.site, context.language, "recipes/")}">${strings.nav.recipes}</a></p>
      <h1>${strings.categories[category]}</h1>
      ${recipeGrid(context, inCategory(context.site, category))}
    </div>`,
  };
};

/** The list of Articles. */
export const articlesPage = (context: PageContext): PageContent => {
  const { site, language } = context;
  const strings = STRINGS[language];
  const addedAt = (article: ArticleFile): number =>
    Date.parse(site.addedDates.get(articleSource(article)) ?? "") || 0;
  const articles = articlesIn(site, language).toSorted(
    (a, b) => addedAt(b) - addedAt(a),
  );
  const topics = ARTICLE_TAGS.map((tag) => ({
    tag,
    count: articles.filter((article) => article.tags.includes(tag)).length,
  })).filter(({ count }) => count > 0);
  return {
    title: strings.nav.articles,
    description: strings.siteDescription,
    body: html`<div class="container section" data-article-index>
      <div class="article-index-heading">
        <h1>${strings.nav.articles}</h1>
        ${choicePicker({
          className: "article-sort",
          label: strings.articleSort,
          choices: [
            { value: "newest", label: strings.newestFirst },
            { value: "oldest", label: strings.oldestFirst },
          ],
          hidden: true,
        })}
      </div>
      <div class="filters article-controls">
      <div class="search article-search" role="search" data-article-search hidden>
        <label class="visually-hidden" for="article-search">${strings.articleSearchLabel}</label>
        <input id="article-search" type="search" placeholder="${strings.articleSearchLabel}" autocomplete="off">
      </div>
      ${
        topics.length === 0
          ? ""
          : html`<div class="chips article-filter" role="group" aria-label="${strings.articleTopics}" data-article-filter hidden>
        <button class="chip" type="button" data-article-tag="" aria-pressed="true">${strings.allCategories} <span class="count">${articles.length}</span></button>
        ${topics.map(({ tag, count }) => html`<button class="chip chip-tag" type="button" data-article-tag="${tag}" aria-pressed="false">${strings.articleTags[tag]} <span class="count topic-count-${tag}">${count}</span></button>`)}
      </div>`
      }
      </div>
      ${articleList(context, articles)}
      <p class="no-results" data-article-no-results hidden>${strings.articleNoResults}</p>
    </div>`,
  };
};

/** One Article, or a page such as About. */
export const articlePage = (
  context: PageContext,
  article: ArticleFile,
): PageContent => ({
  title: article.title,
  description: article.summary,
  photo: article.photo,
  body: html`<article class="container section narrow"${context.path.startsWith("articles/") ? raw(" data-article-images") : ""}>
    ${context.path.startsWith("articles/") ? html`<div class="article-metadata">${articleTopics(context, article, true)}${addedDate(context, articleSource(article))}</div>` : ""}
    <h1>${article.title}</h1>
    ${article.photo === undefined ? "" : html`<img class="article-photo" src="${siteUrl(context.site, `photos/${article.photo}`)}" alt="" decoding="async">`}
    <div class="prose">${raw(article.html)}</div>
  </article>`,
});
/** The site root: sends visitors to their Language. */
export const rootPage = (site: Site): string =>
  `<!DOCTYPE html>\n${
    html`<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${SITE_NAME}</title>
  ${socialMetadata({ site, title: SITE_NAME, description: STRINGS.en.siteDescription, path: "" })}
  <link rel="alternate" hreflang="en" href="${siteUrl(site, "en/")}">
  <link rel="alternate" hreflang="ru" href="${siteUrl(site, "ru/")}">
  <script>
    (() => {
      const stored = localStorage.getItem("pranic-diet:language");
      const browser = (navigator.languages || [navigator.language]).some((l) => /^(ru|be|uk|kk)/i.test(l)) ? "ru" : "en";
      location.replace(${raw(JSON.stringify(site.base))} + (stored === "en" || stored === "ru" ? stored : browser) + "/");
    })();
  </script>
</head>
<body>
  <p><a href="${siteUrl(site, "en/")}">English</a> · <a href="${siteUrl(site, "ru/")}">Русский</a></p>
</body>
</html>`.value
  }\n`;
/** The page GitHub Pages serves for a missing path, in both Languages. */
export const notFoundPage = (site: Site): string =>
  `<!DOCTYPE html>\n${
    html`<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${STRINGS.en.notFound} · ${SITE_NAME}</title>
  <link rel="stylesheet" href="${siteUrl(site, "assets/site.css")}">
</head>
<body>
  <main class="container section narrow">
    <h1>${STRINGS.en.notFound}</h1>
    <p>${STRINGS.en.notFoundText} <a href="${siteUrl(site, "en/")}">${STRINGS.en.backHome}</a></p>
    <h2 lang="ru">${STRINGS.ru.notFound}</h2>
    <p lang="ru">${STRINGS.ru.notFoundText} <a href="${siteUrl(site, "ru/")}">${STRINGS.ru.backHome}</a></p>
  </main>
</body>
</html>`.value
  }\n`;

import { STRINGS } from "../domain/strings.ts";
import type { Category } from "../domain/types.ts";
import type { SafeHtml } from "./html.ts";
import { html } from "./html.ts";
import type { PageContext } from "./layout.ts";
import { pageUrl, siteUrl } from "./layout.ts";
import type { RecipeEntry, Site } from "./model.ts";

/** A Recipe's photo, or the Category placeholder when it has none. */
export const recipePhoto = (
  { site, language }: PageContext,
  entry: RecipeEntry,
  className: string,
): SafeHtml => {
  const { photo, category } = entry.recipe;
  if (photo !== undefined) {
    return html`<img class="${className}" src="${siteUrl(site, `photos/${photo}`)}" alt="${entry.recipe[language].title}" loading="lazy" decoding="async">`;
  }
  return html`<div class="${className} photo-placeholder placeholder-${category}" aria-hidden="true"><span>${STRINGS[language].categories[category]}</span></div>`;
};

/** A Recipe card for a grid. Data attributes let the browser filter it. */
export const recipeCard = (
  context: PageContext,
  entry: RecipeEntry,
): SafeHtml => {
  const { site, language } = context;
  const strings = STRINGS[language];
  const text = entry.recipe[language];
  return html`<li class="card" data-recipe-card data-slug="${entry.slug}" data-category="${entry.recipe.category}" data-regions="${entry.regions.join(" ")}" data-tags="${entry.tags.join(" ")}">
    <a class="card-link" href="${pageUrl(site, language, `recipes/${entry.slug}/`)}">
      ${recipePhoto(context, entry, "card-photo")}
      <div class="card-body">
        <p class="card-category">${strings.categories[entry.recipe.category]}</p>
        <h3 class="card-title">${text.title}</h3>
        <p class="card-summary">${text.summary}</p>
        <p class="card-meta"><span class="time">${strings.minutes(entry.recipe.minutes)}</span></p>
      </div>
    </a>
  </li>`;
};

/** A grid of Recipe cards, with the message shown when filters hide them all. */
export const recipeGrid = (
  context: PageContext,
  entries: readonly RecipeEntry[],
): SafeHtml =>
  html`<ul class="card-grid" data-recipe-list>${entries.map((entry) => recipeCard(context, entry))}</ul>
  <p class="no-results" data-no-results hidden>${STRINGS[context.language].noResults}</p>`;

/** Recipes of a Category, in Site order. */
export const inCategory = (
  site: Site,
  category: Category,
): readonly RecipeEntry[] =>
  site.recipes.filter((entry) => entry.recipe.category === category);

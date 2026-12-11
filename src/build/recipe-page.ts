import { NUTRITION } from "../../content/nutrition.ts";
import { nutritionPerServing } from "../domain/nutrition.ts";
import { STRINGS } from "../domain/strings.ts";
import type { IngredientList, Language } from "../domain/types.ts";
import { BASE_SERVINGS } from "../domain/types.ts";
import type { LineView } from "../domain/view.ts";
import { lineViews } from "../domain/view.ts";
import { recipePhoto } from "./cards.ts";
import type { SafeHtml } from "./html.ts";
import { html, inlineJson } from "./html.ts";
import type { PageContent, PageContext } from "./layout.ts";
import { addedDate, pageUrl } from "./layout.ts";
import type { RecipeEntry } from "./model.ts";
import { findArticle } from "./model.ts";

/** Slug of the Article that explains which foods are pranic. */
export const PRANIC_ARTICLE = "pranic-food";

/** The data a Recipe page's calculator works from, embedded in the page. */
export interface RecipePageData {
  readonly lines: RecipeEntry["recipe"]["ingredients"];
  readonly ingredients: IngredientList;
  readonly regions: RecipeEntry["regions"];
}

/** One Ingredient line's HTML. The browser re-renders the same markup. */
export const lineHtml = (view: LineView): SafeHtml =>
  html`<li><span class="ingredient-name">${view.name}</span> <span class="ingredient-amount">${view.quantity.main}${view.quantity.hint === undefined ? "" : html` <span class="hint">(${view.quantity.hint})</span>`}</span>${view.detail === undefined ? "" : html` <span class="ingredient-detail">${view.detail}</span>`}</li>`;

const notice = (context: PageContext, entry: RecipeEntry): SafeHtml => {
  if (entry.negative.length === 0) return html``;
  const { site, language } = context;
  const strings = STRINGS[language];
  const names = entry.negative.map(
    (id) => site.ingredients[id]?.name[language] ?? id,
  );
  const why =
    findArticle(site.articles, PRANIC_ARTICLE, language) === undefined
      ? ""
      : html` <a href="${pageUrl(site, language, `articles/${PRANIC_ARTICLE}/`)}">${strings.pranicLink}</a>`;
  return html`<p class="notice" role="note">${strings.negativeNotice(names)}${why}</p>`;
};

const pageData = (context: PageContext, entry: RecipeEntry): RecipePageData => {
  const used = new Set(
    entry.recipe.ingredients.flatMap((line) => [
      line.ingredient,
      ...Object.values(line.substitutes ?? {}),
    ]),
  );
  return {
    lines: entry.recipe.ingredients,
    ingredients: Object.fromEntries(
      Object.entries(context.site.ingredients).filter(([id]) => used.has(id)),
    ),
    regions: entry.regions,
  };
};

const servingsControl = (language: Language): SafeHtml => {
  const strings = STRINGS[language];
  return html`<div class="servings" data-servings-control>
    <span class="servings-label" id="servings-label">${strings.servings}</span>
    <button type="button" class="step" data-servings-step="-1" aria-label="${strings.fewerServings}">−</button>
    <output class="servings-count" data-servings aria-labelledby="servings-label" aria-live="polite">${BASE_SERVINGS}</output>
    <button type="button" class="step" data-servings-step="1" aria-label="${strings.moreServings}">+</button>
  </div>`;
};

const tagList = (context: PageContext, entry: RecipeEntry): SafeHtml => {
  const strings = STRINGS[context.language];
  return html`<ul class="meta">
    <li class="time">${strings.minutes(entry.recipe.minutes)}</li>
    ${entry.tags.map((tag) => html`<li class="tag">${strings.tags[tag]}</li>`)}
  </ul>`;
};

const nutrition = (context: PageContext, entry: RecipeEntry): SafeHtml => {
  const values = nutritionPerServing(
    entry.recipe.ingredients,
    context.site.ingredients,
    NUTRITION,
  );
  if (values === undefined) return html``;
  const strings = STRINGS[context.language];
  const number = (value: number): string =>
    new Intl.NumberFormat(context.language, {
      maximumFractionDigits: 1,
    }).format(value);
  return html`<section class="nutrition" aria-labelledby="nutrition-title">
    <h2 id="nutrition-title">${strings.nutrition} <span class="nutrition-estimate">(${strings.nutritionEstimate})</span></h2>
    <dl><div><dt>${strings.calories}</dt><dd>${String(Math.round(values.calories))} kcal</dd></div>
      <div><dt>${strings.protein}</dt><dd>${number(values.protein)} ${context.language === "ru" ? "г" : "g"}</dd></div>
      <div><dt>${strings.fat}</dt><dd>${number(values.fat)} ${context.language === "ru" ? "г" : "g"}</dd></div>
      <div><dt>${strings.carbs}</dt><dd>${number(values.carbs)} ${context.language === "ru" ? "г" : "g"}</dd></div></dl>
  </section>`;
};

const body = (context: PageContext, entry: RecipeEntry): SafeHtml => {
  const { site, language } = context;
  const strings = STRINGS[language];
  const text = entry.recipe[language];
  const views = lineViews(entry.recipe.ingredients, site.ingredients, {
    servings: BASE_SERVINGS,
    language,
    region: "all",
  });
  return html`<article class="recipe" data-recipe>
    <div class="container recipe-head">
      <div class="recipe-intro">
        <div class="dated-heading">
          <p class="eyebrow"><a href="${pageUrl(site, language, `categories/${entry.recipe.category}/`)}">${strings.categories[entry.recipe.category]}</a></p>
          ${addedDate(context, `recipes/${entry.slug}.ts`)}
        </div>
        <h1>${text.title}</h1>
        <p class="lede">${text.summary}</p>
        ${tagList(context, entry)}
        ${notice(context, entry)}
      </div>
      ${recipePhoto(context, entry, "recipe-photo")}
    </div>
    <div class="container recipe-body">
      <section class="ingredients" aria-labelledby="ingredients-title">
        <h2 id="ingredients-title">${strings.ingredients}</h2>
        ${servingsControl(language)}
        <ul class="ingredient-list" data-ingredient-list>${views.map((view) => lineHtml(view))}</ul>
        ${nutrition(context, entry)}
      </section>
      <section class="method" aria-labelledby="method-title">
        <h2 id="method-title">${strings.method}</h2>
        <ol class="steps">${text.steps.map((step) => html`<li>${step}</li>`)}</ol>
        ${text.tips === undefined || text.tips.length === 0 ? "" : html`<h2>${strings.tips}</h2><ul class="tips">${text.tips.map((tip) => html`<li>${tip}</li>`)}</ul>`}
        ${text.variations === undefined || text.variations.length === 0 ? "" : html`<h2>${strings.variations}</h2><ul class="tips">${text.variations.map((variation) => html`<li>${variation}</li>`)}</ul>`}
      </section>
    </div>
    <script type="application/json" data-recipe-data>${inlineJson(pageData(context, entry))}</script>
  </article>`;
};

/** A Recipe's page. */
export const recipePage = (
  context: PageContext,
  entry: RecipeEntry,
): PageContent => {
  const text = entry.recipe[context.language];
  return {
    title: text.title,
    description: text.summary,
    photo: entry.recipe.photo,
    body: body(context, entry),
  };
};

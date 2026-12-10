import type { RegionChoice } from "../domain/regions.ts";
import type {
  IngredientList,
  Language,
  RecipeIngredient,
  Region,
} from "../domain/types.ts";
import type { LineView } from "../domain/view.ts";
import { lineViews } from "../domain/view.ts";
import { clampServings, loadServings, saveServings } from "./storage.ts";

interface PageData {
  readonly lines: readonly RecipeIngredient[];
  readonly ingredients: IngredientList;
  readonly regions: readonly Region[];
}

const isPageData = (value: unknown): value is PageData =>
  typeof value === "object" &&
  value !== null &&
  "lines" in value &&
  Array.isArray(value.lines) &&
  "ingredients" in value &&
  typeof value.ingredients === "object";

const span = (className: string, text: string): HTMLSpanElement => {
  const element = document.createElement("span");
  element.className = className;
  element.textContent = text;
  return element;
};

/** Mirrors lineHtml in src/build/recipe-page.ts. */
const lineElement = (view: LineView): HTMLLIElement => {
  const item = document.createElement("li");
  const amount = span("ingredient-amount", view.quantity.main);
  if (view.quantity.hint !== undefined) {
    amount.append(" ", span("hint", `(${view.quantity.hint})`));
  }
  item.append(span("ingredient-name", view.name), " ", amount);
  if (view.detail !== undefined) {
    item.append(" ", span("ingredient-detail", view.detail));
  }
  return item;
};

/** Wires the Servings calculator on a Recipe page. Returns a re-render for Region changes. */
export const setUpCalculator = (
  language: Language,
  getRegion: () => RegionChoice,
): ((region: RegionChoice) => void) | undefined => {
  const dataElement = document.querySelector("[data-recipe-data]");
  const list = document.querySelector("[data-ingredient-list]");
  const output = document.querySelector("[data-servings]");
  if (dataElement === null || list === null || output === null)
    return undefined;
  const data: unknown = JSON.parse(dataElement.textContent);
  if (!isPageData(data)) return undefined;
  const state = { servings: loadServings() };

  const render = (region: RegionChoice): void => {
    output.textContent = String(state.servings);
    const views = lineViews(data.lines, data.ingredients, {
      servings: state.servings,
      language,
      region,
    });
    list.replaceChildren(...views.map((view) => lineElement(view)));
  };

  for (const button of document.querySelectorAll<HTMLButtonElement>(
    "[data-servings-step]",
  )) {
    button.addEventListener("click", () => {
      state.servings = clampServings(
        state.servings + Number(button.dataset["servingsStep"]),
      );
      saveServings(state.servings);
      render(getRegion());
    });
  }
  render(getRegion());
  return render;
};

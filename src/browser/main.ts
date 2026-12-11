import type { RegionChoice } from "../domain/regions.ts";
import { setUpCalculator } from "./calculator.ts";
import { setUpFilters } from "./filters.ts";
import { isLanguage, loadRegion, saveLanguage, saveRegion } from "./storage.ts";

const isRegionChoice = (value: string): value is RegionChoice =>
  ["all", "india", "europe", "russia"].includes(value);

const setUpLanguagePicker = (): void => {
  const picker = document.querySelector<HTMLDetailsElement>(".language-picker");
  if (picker === null) return;
  const summary = picker.querySelector("summary");
  if (summary === null) return;

  for (const link of picker.querySelectorAll<HTMLAnchorElement>(
    "[data-language-link]",
  )) {
    link.addEventListener("click", () => {
      saveLanguage(link.dataset["languageLink"] ?? "");
    });
  }
  document.addEventListener("click", (event) => {
    if (event.target instanceof Node && !picker.contains(event.target)) {
      picker.open = false;
    }
  });
  picker.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !picker.open) return;
    picker.open = false;
    summary.focus();
  });
};

const start = (): void => {
  const root = document.documentElement;
  const { language } = root.dataset;
  const base = root.dataset["base"] ?? "/";
  if (!isLanguage(language)) return;
  saveLanguage(language);

  const state = { region: loadRegion() };
  const refilter = setUpFilters(base, language, state.region);
  const rerender = setUpCalculator(language, () => state.region);

  for (const select of document.querySelectorAll<HTMLSelectElement>(
    "[data-region-select]",
  )) {
    select.value = state.region;
    select.addEventListener("change", () => {
      if (!isRegionChoice(select.value)) return;
      state.region = select.value;
      saveRegion(state.region);
      refilter(state.region);
      rerender?.(state.region);
    });
  }
  setUpLanguagePicker();
};

start();

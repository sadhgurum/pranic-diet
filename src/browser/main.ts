import type { RegionChoice } from "../domain/regions.ts";
import { setUpCalculator } from "./calculator.ts";
import { setUpFilters } from "./filters.ts";
import { isLanguage, loadRegion, saveLanguage, saveRegion } from "./storage.ts";

const isRegionChoice = (value: string): value is RegionChoice =>
  ["all", "india", "europe", "russia"].includes(value);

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
  for (const link of document.querySelectorAll<HTMLAnchorElement>(
    "[data-language-link]",
  )) {
    link.addEventListener("click", () => {
      saveLanguage(link.dataset["languageLink"] ?? "");
    });
  }
};

start();

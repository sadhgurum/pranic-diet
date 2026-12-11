import type { RegionChoice } from "../domain/regions.ts";
import { REGIONS } from "../domain/types.ts";
import { setUpCalculator } from "./calculator.ts";
import { setUpFilters } from "./filters.ts";
import { isLanguage, loadRegion, saveLanguage, saveRegion } from "./storage.ts";

const isRegionChoice = (value: string): value is RegionChoice =>
  value === "all" || REGIONS.some((region) => region === value);

const setUpPickerDismissal = (
  picker: HTMLDetailsElement,
  summary: HTMLElement,
): void => {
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

const setUpRegionPicker = (
  initialRegion: RegionChoice,
  onChange: (region: RegionChoice) => void,
): void => {
  const picker = document.querySelector<HTMLDetailsElement>(".region-picker");
  if (picker === null) return;
  const summary = picker.querySelector("summary");
  const label = picker.querySelector("[data-region-label]");
  if (summary === null || label === null) return;

  const options = picker.querySelectorAll("button");
  for (const option of options) {
    const selected = option.value === initialRegion;
    option.setAttribute("aria-pressed", String(selected));
    if (selected) label.textContent = option.textContent;
    option.addEventListener("click", () => {
      const region = option.value;
      if (!isRegionChoice(region)) return;
      for (const button of options) {
        button.setAttribute("aria-pressed", String(button === option));
      }
      label.textContent = option.textContent;
      picker.open = false;
      summary.focus();
      onChange(region);
    });
  }
  setUpPickerDismissal(picker, summary);
};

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
  setUpPickerDismissal(picker, summary);
};

const showDailyHomeFeature = (): void => {
  const template = document.querySelector<HTMLTemplateElement>(
    "[data-home-features]",
  );
  const current = document.querySelector<HTMLAnchorElement>(".hero-feature");
  if (template === null || current === null) return;

  const features =
    template.content.querySelectorAll<HTMLAnchorElement>(".hero-feature");
  if (features.length === 0) return;
  const today = new Date();
  // Number local calendar days without counting the hours lost or gained at daylight saving changes.
  const day =
    Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) /
    86_400_000;
  const feature = features.item(day % features.length);
  if (
    feature !== null &&
    feature.getAttribute("href") !== current.getAttribute("href")
  ) {
    current.replaceWith(feature);
  }
};

const start = (): void => {
  const root = document.documentElement;
  const { language } = root.dataset;
  const base = root.dataset["base"] ?? "/";
  if (!isLanguage(language)) return;
  saveLanguage(language);
  showDailyHomeFeature();

  const state = { region: loadRegion() };
  const refilter = setUpFilters(base, language, state.region);
  const rerender = setUpCalculator(language, () => state.region);

  setUpRegionPicker(state.region, (region) => {
    state.region = region;
    saveRegion(region);
    refilter(region);
    rerender?.(region);
  });
  setUpLanguagePicker();
};

start();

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

const setUpChoicePicker = (
  picker: HTMLDetailsElement,
  initialValue: string,
  onChange: (value: string) => void,
): void => {
  const summary = picker.querySelector("summary");
  const label = picker.querySelector("[data-choice-label]");
  if (summary === null || label === null) return;

  const options = picker.querySelectorAll("button");
  for (const option of options) {
    const selected = option.value === initialValue;
    option.setAttribute("aria-pressed", String(selected));
    if (selected) label.textContent = option.textContent;
    option.addEventListener("click", () => {
      for (const button of options) {
        button.setAttribute("aria-pressed", String(button === option));
      }
      label.textContent = option.textContent;
      picker.open = false;
      summary.focus();
      onChange(option.value);
    });
  }
  setUpPickerDismissal(picker, summary);
};

const setUpRegionPicker = (
  initialRegion: RegionChoice,
  onChange: (region: RegionChoice) => void,
): void => {
  const picker = document.querySelector<HTMLDetailsElement>(".region-picker");
  if (picker === null) return;
  setUpChoicePicker(picker, initialRegion, (value) => {
    if (isRegionChoice(value)) onChange(value);
  });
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

const setUpArticleSort = (): void => {
  const picker = document.querySelector<HTMLDetailsElement>(".article-sort");
  const list = document.querySelector(".article-list");
  if (picker === null || list === null) return;
  const newest = [...list.children];
  const dated = newest.filter((item) => item.querySelector("time") !== null);
  if (dated.length < 2) return;
  const undated = newest.filter((item) => item.querySelector("time") === null);
  const oldest = [...dated.toReversed(), ...undated];
  setUpChoicePicker(picker, "newest", (value) => {
    list.append(...(value === "oldest" ? oldest : newest));
  });
  picker.hidden = false;
};

const setUpArticleTopics = (): void => {
  const index = document.querySelector("[data-article-index]");
  const filter = index?.querySelector<HTMLElement>("[data-article-filter]");
  if (filter === null || filter === undefined) return;
  const buttons = [
    ...filter.querySelectorAll<HTMLButtonElement>("[data-article-tag]"),
  ];
  const entries = index?.querySelectorAll<HTMLElement>("[data-article-topics]");
  const url = new URL(location.href);
  const apply = (topic: string): void => {
    for (const button of buttons)
      button.setAttribute(
        "aria-pressed",
        String(button.dataset["articleTag"] === topic),
      );
    for (const entry of entries ?? []) {
      entry.hidden =
        topic !== "" &&
        !(entry.dataset["articleTopics"] ?? "").split(" ").includes(topic);
    }
  };
  const initial = url.searchParams.get("tag") ?? "";
  apply(
    buttons.some((button) => button.dataset["articleTag"] === initial)
      ? initial
      : "",
  );
  for (const button of buttons) {
    button.addEventListener("click", () => {
      const topic = button.dataset["articleTag"] ?? "";
      apply(topic);
      if (topic === "") url.searchParams.delete("tag");
      else url.searchParams.set("tag", topic);
      history.replaceState(null, "", url);
    });
  }
  filter.hidden = false;
};

const start = (): void => {
  const root = document.documentElement;
  const { language } = root.dataset;
  const base = root.dataset["base"] ?? "/";
  if (!isLanguage(language)) return;
  saveLanguage(language);
  showDailyHomeFeature();
  setUpArticleSort();
  setUpArticleTopics();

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

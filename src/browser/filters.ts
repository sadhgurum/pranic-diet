import type { RegionChoice } from "../domain/regions.ts";
import { matchesQuery } from "../domain/search.ts";
import type { Language } from "../domain/types.ts";

interface Filters {
  query: string;
  category: string;
  readonly tags: Set<string>;
  region: RegionChoice;
}

type WordIndex = ReadonlyMap<string, readonly string[]>;

const isEntry = (
  value: unknown,
  language: Language,
): value is { readonly slug: string } & Record<
  Language,
  { readonly words: readonly string[] }
> =>
  typeof value === "object" &&
  value !== null &&
  "slug" in value &&
  typeof value.slug === "string" &&
  language in value;

const loadIndex = async (
  base: string,
  language: Language,
): Promise<WordIndex> => {
  const response = await fetch(`${base}data/recipes.json`);
  const entries: unknown = await response.json();
  if (!Array.isArray(entries)) return new Map();
  return new Map(
    entries.flatMap((entry: unknown) =>
      isEntry(entry, language)
        ? [[entry.slug, entry[language].words] as const]
        : [],
    ),
  );
};

const matchesSearchAndRegion = (
  card: HTMLElement,
  filters: Filters,
  index: WordIndex,
): boolean => {
  const { regions = "", slug = "" } = card.dataset;
  if (
    filters.region !== "all" &&
    !regions.split(" ").includes(filters.region)
  ) {
    return false;
  }
  if (filters.query.trim() === "") return true;
  return matchesQuery(filters.query, index.get(slug) ?? []);
};

const updateChipCounts = (
  cards: readonly HTMLElement[],
  visibleCards: readonly HTMLElement[],
): void => {
  for (const chip of document.querySelectorAll<HTMLElement>(
    "[data-category-filter]",
  )) {
    const count = chip.querySelector(".count");
    const category = chip.dataset["categoryFilter"];
    if (count !== null) {
      count.textContent = String(
        category === ""
          ? cards.length
          : cards.filter((card) => card.dataset["category"] === category)
              .length,
      );
    }
  }
  for (const chip of document.querySelectorAll<HTMLElement>(
    "[data-tag-filter]",
  )) {
    const count = chip.querySelector(".count");
    const tag = chip.dataset["tagFilter"] ?? "";
    if (count !== null) {
      count.textContent = String(
        visibleCards.filter((card) =>
          (card.dataset["tags"] ?? "").split(" ").includes(tag),
        ).length,
      );
    }
  }
};

const applyFilters = (filters: Filters, index: WordIndex): void => {
  for (const list of document.querySelectorAll("[data-recipe-list]")) {
    const matchingTags: HTMLElement[] = [];
    const visibleCards: HTMLElement[] = [];
    const selectedTags = [...filters.tags];
    for (const card of list.querySelectorAll<HTMLElement>(
      "[data-recipe-card]",
    )) {
      const { category, tags = "" } = card.dataset;
      const cardTags = tags.split(" ");
      const matches =
        matchesSearchAndRegion(card, filters, index) &&
        selectedTags.every((tag) => cardTags.includes(tag));
      if (matches) matchingTags.push(card);
      const visible =
        matches && (filters.category === "" || category === filters.category);
      card.hidden = !visible;
      if (visible) visibleCards.push(card);
    }
    updateChipCounts(matchingTags, visibleCards);
    const message = list.nextElementSibling;
    if (
      message instanceof HTMLElement &&
      message.dataset["noResults"] !== undefined
    ) {
      message.hidden = visibleCards.length > 0;
    }
  }
};

const syncUrl = (filters: Filters): void => {
  const url = new URL(location.href);
  for (const [key, value] of [
    ["q", filters.query],
    ["category", filters.category],
    ["tags", [...filters.tags].join(",")],
  ] as const) {
    if (value === "") url.searchParams.delete(key);
    else url.searchParams.set(key, value);
  }
  history.replaceState(null, "", url);
};

const setUpChips = (filters: Filters, update: () => void): void => {
  const categoryChips = document.querySelectorAll<HTMLButtonElement>(
    "[data-category-filter]",
  );
  for (const chip of categoryChips) {
    chip.setAttribute(
      "aria-pressed",
      String(chip.dataset["categoryFilter"] === filters.category),
    );
    chip.addEventListener("click", () => {
      filters.category = chip.dataset["categoryFilter"] ?? "";
      for (const other of categoryChips)
        other.setAttribute("aria-pressed", String(other === chip));
      update();
    });
  }
  for (const chip of document.querySelectorAll<HTMLButtonElement>(
    "[data-tag-filter]",
  )) {
    const tag = chip.dataset["tagFilter"] ?? "";
    chip.setAttribute("aria-pressed", String(filters.tags.has(tag)));
    chip.addEventListener("click", () => {
      if (filters.tags.has(tag)) filters.tags.delete(tag);
      else filters.tags.add(tag);
      chip.setAttribute("aria-pressed", String(filters.tags.has(tag)));
      update();
    });
  }
};

/** Wires search, Category and Tag filters on Recipe lists. Returns a re-filter for Region changes. */
export const setUpFilters = (
  base: string,
  language: Language,
  region: RegionChoice,
): ((region: RegionChoice) => void) => {
  const params = new URLSearchParams(location.search);
  const filters: Filters = {
    query: params.get("q") ?? "",
    category: params.get("category") ?? "",
    tags: new Set(
      (params.get("tags") ?? "").split(",").filter((tag) => tag !== ""),
    ),
    region,
  };
  let index: WordIndex = new Map();
  const update = (): void => {
    applyFilters(filters, index);
    if (document.querySelector("[data-filters]") !== null) syncUrl(filters);
  };
  const input = document.querySelector<HTMLInputElement>(
    "[data-filters] [data-search-input]",
  );
  if (input !== null) {
    input.value = filters.query;
    input.form?.addEventListener("submit", (event) => {
      event.preventDefault();
    });
    input.addEventListener("input", () => {
      filters.query = input.value;
      update();
    });
    loadIndex(base, language)
      .then((loaded) => {
        index = loaded;
        update();
        return undefined;
      })
      .catch(() => {
        // Without the index, search stays off; the other filters still work.
      });
  }
  setUpChips(filters, update);
  update();
  return (next) => {
    filters.region = next;
    update();
  };
};

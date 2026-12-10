import type { RegionChoice } from "../domain/regions.ts";
import type { Language } from "../domain/types.ts";
import {
  BASE_SERVINGS,
  LANGUAGES,
  MAX_SERVINGS,
  MIN_SERVINGS,
  REGIONS,
} from "../domain/types.ts";

const KEYS = {
  region: "pranic-diet:region",
  servings: "pranic-diet:servings",
  language: "pranic-diet:language",
} as const;

const read = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

const write = (key: string, value: string): void => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage can be off (private mode); the choice then lasts for this page only.
  }
};

export const loadRegion = (): RegionChoice => {
  const value = read(KEYS.region);
  return REGIONS.find((region) => region === value) ?? "all";
};

export const saveRegion = (region: RegionChoice): void => {
  write(KEYS.region, region);
};

export const clampServings = (value: number): number =>
  Math.min(MAX_SERVINGS, Math.max(MIN_SERVINGS, Math.round(value)));

export const loadServings = (): number => {
  const value = Number(read(KEYS.servings));
  return Number.isFinite(value) && value > 0
    ? clampServings(value)
    : BASE_SERVINGS;
};

export const saveServings = (servings: number): void => {
  write(KEYS.servings, String(servings));
};

export const saveLanguage = (language: string): void => {
  if (LANGUAGES.some((known) => known === language)) {
    write(KEYS.language, language);
  }
};

export const isLanguage = (value: string | undefined): value is Language =>
  LANGUAGES.some((language) => language === value);

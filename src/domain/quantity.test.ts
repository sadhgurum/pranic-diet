import { describe, expect, it } from "vitest";
import { LIST } from "./fixtures.test-helper.ts";
import {
  displayHint,
  formatFraction,
  roundCanonical,
  scaleAmount,
  viewQuantity,
} from "./quantity.ts";
import type { Ingredient } from "./types.ts";

const ingredient = (id: string): Ingredient => {
  const found = LIST[id];
  if (found === undefined) throw new Error(`No fixture ${id}`);
  return found;
};

describe("scaling", () => {
  it("scales a quantity for 2 Servings to any number of Servings", () => {
    expect(scaleAmount(100, 2)).toBe(100);
    expect(scaleAmount(100, 1)).toBe(50);
    expect(scaleAmount(100, 5)).toBe(250);
  });

  it("rounds to precisions a cook can use", () => {
    expect(roundCanonical(0.33)).toBe(0.3);
    expect(roundCanonical(3.3)).toBe(3.5);
    expect(roundCanonical(42.4)).toBe(42);
    expect(roundCanonical(247)).toBe(245);
  });
});

describe("fractions", () => {
  it("writes quarters with fraction glyphs", () => {
    expect(formatFraction(0)).toBe("0");
    expect(formatFraction(0.25)).toBe("¼");
    expect(formatFraction(1.5)).toBe("1½");
    expect(formatFraction(2)).toBe("2");
    expect(formatFraction(2.75)).toBe("2¾");
  });
});

describe("Display hints", () => {
  it("shows pieces for countable Ingredients", () => {
    expect(displayHint(ingredient("banana"), 180, "en")).toBe("1½ bananas");
    expect(displayHint(ingredient("banana"), 120, "en")).toBe("1 banana");
    expect(displayHint(ingredient("banana"), 240, "ru")).toBe("2 банана");
    expect(displayHint(ingredient("banana"), 600, "ru")).toBe("5 бананов");
  });

  it("shows cups for loose Ingredients from ¼ cup up", () => {
    expect(displayHint(ingredient("oats"), 90, "en")).toBe("1 cup");
    expect(displayHint(ingredient("oats"), 135, "en")).toBe("1½ cups");
    expect(displayHint(ingredient("milk"), 500, "ru")).toBe("2 стакана");
  });

  it("shows spoons below ¼ cup", () => {
    expect(displayHint(ingredient("milk"), 30, "en")).toBe("2 tbsp");
    expect(displayHint(ingredient("salt"), 6, "en")).toBe("1 tsp");
    expect(displayHint(ingredient("salt"), 6, "ru")).toBe("1 ч. л.");
    expect(displayHint(ingredient("salt"), 0.2, "en")).toBe("a pinch");
  });

  it("shows no hint for Ingredients with no density or piece weight", () => {
    expect(displayHint(ingredient("almonds"), 50, "en")).toBeUndefined();
  });
});

describe("viewQuantity", () => {
  it("shows the scaled Canonical quantity with its hint", () => {
    expect(
      viewQuantity(ingredient("banana"), 120, { servings: 3, language: "en" }),
    ).toStrictEqual({ main: "180 g", hint: "1½ bananas" });
    expect(
      viewQuantity(ingredient("milk"), 400, { servings: 2, language: "ru" }),
    ).toStrictEqual({ main: "400 мл", hint: "1½ стакана" });
  });

  it("shows 'to taste' when there is no quantity", () => {
    expect(
      viewQuantity(ingredient("salt"), undefined, {
        servings: 4,
        language: "ru",
      }),
    ).toStrictEqual({ main: "по вкусу" });
  });

  it("scales suggested quantities for ingredients used to taste", () => {
    expect(
      viewQuantity(ingredient("salt"), undefined, {
        servings: 4,
        language: "en",
        suggestedAmount: 3,
      }),
    ).toStrictEqual({ main: "to taste", hint: "about 6 g, 1 tsp" });
    expect(
      viewQuantity(ingredient("salt"), undefined, {
        servings: 2,
        language: "ru",
        suggestedAmount: 6,
      }),
    ).toStrictEqual({ main: "по вкусу", hint: "примерно 6 г, 1 ч. л." });
  });

  it("omits the hint when none helps", () => {
    expect(
      viewQuantity(ingredient("almonds"), 30, { servings: 2, language: "en" }),
    ).toStrictEqual({ main: "30 g" });
  });
});

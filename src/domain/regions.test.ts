import { describe, expect, it } from "vitest";
import { LIST, recipe } from "./fixtures.test-helper.ts";
import { recipeRegions, resolveForRegion, suitsRegion } from "./regions.ts";

describe("Regions", () => {
  it("derives Regions from Ingredient availability and Substitutes", () => {
    expect(recipeRegions(recipe(), LIST)).toStrictEqual([
      "india",
      "europe",
      "russia",
    ]);
  });

  it("drops a Region where an Ingredient has no Substitute", () => {
    const withCurryLeaves = recipe({
      ingredients: [{ ingredient: "curryLeaves", amount: 2 }],
    });

    expect(recipeRegions(withCurryLeaves, LIST)).toStrictEqual(["india"]);
    expect(suitsRegion(withCurryLeaves, LIST, "europe")).toBe(false);
  });

  it("never lets an optional Ingredient restrict a Recipe", () => {
    const optional = recipe({
      ingredients: [
        { ingredient: "banana", amount: 120 },
        { ingredient: "curryLeaves", amount: 2, optional: true },
      ],
    });

    expect(recipeRegions(optional, LIST)).toHaveLength(3);
  });

  it("treats an unknown Ingredient as unavailable", () => {
    const unknown = recipe({ ingredients: [{ ingredient: "dragonfruit" }] });

    expect(recipeRegions(unknown, LIST)).toStrictEqual([]);
  });
});

describe("resolveForRegion", () => {
  it("swaps in the Substitute for the chosen Region", () => {
    const [oats] = resolveForRegion(recipe(), LIST, "india");

    expect(oats?.ingredient).toBe("poha");
    expect(oats?.original).toBe("oats");
  });

  it("keeps the original where it is available", () => {
    const [oats, milk] = resolveForRegion(recipe(), LIST, "europe");

    expect(oats?.ingredient).toBe("oats");
    expect(oats?.original).toBeUndefined();
    expect(milk?.ingredient).toBe("milk");
  });

  it("lists Substitutes by Region when all Regions are shown", () => {
    const [oats, milk] = resolveForRegion(recipe(), LIST, "all");

    expect(oats?.ingredient).toBe("oats");
    expect(oats?.substitutes).toStrictEqual({ india: "poha" });
    expect(milk?.substitutes).toBeUndefined();
  });
});

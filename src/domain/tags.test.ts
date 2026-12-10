import { describe, expect, it } from "vitest";
import { LIST, recipe } from "./fixtures.test-helper.ts";
import { derivedTags, negativePranicIngredients, timeTags } from "./tags.ts";

describe("time Tags", () => {
  it("derives time Tags from total time", () => {
    expect(timeTags(15)).toStrictEqual(["under-15-min", "under-30-min"]);
    expect(timeTags(16)).toStrictEqual(["under-30-min"]);
    expect(timeTags(30)).toStrictEqual(["under-30-min"]);
    expect(timeTags(31)).toStrictEqual([]);
  });
});

describe("derivedTags", () => {
  it("marks a Recipe with dairy or gluten as neither vegan nor gluten-free", () => {
    expect(derivedTags(recipe(), LIST)).toStrictEqual([
      "nut-free",
      "under-15-min",
      "under-30-min",
    ]);
  });

  it("marks a plant-only Recipe vegan", () => {
    const plain = recipe({
      minutes: 40,
      ingredients: [
        { ingredient: "banana", amount: 120 },
        { ingredient: "almonds", amount: 30 },
      ],
    });

    expect(derivedTags(plain, LIST)).toStrictEqual(["vegan", "gluten-free"]);
  });
});

describe("negativePranicIngredients", () => {
  it("lists Negative-pranic ingredients once each", () => {
    const withGarlic = recipe({
      ingredients: [
        { ingredient: "garlic", amount: 5 },
        { ingredient: "banana", amount: 120 },
        { ingredient: "garlic", amount: 5 },
      ],
    });

    expect(negativePranicIngredients(withGarlic, LIST)).toStrictEqual([
      "garlic",
    ]);
    expect(negativePranicIngredients(recipe(), LIST)).toStrictEqual([]);
  });
});

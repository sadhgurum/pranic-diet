import { describe, expect, it } from "vitest";
import { LIST, recipe } from "./fixtures.test-helper.ts";
import { lineViews } from "./view.ts";

describe("lineViews", () => {
  it("shows Substitutes for every Region when no Region is chosen", () => {
    const [oats, milk, banana] = lineViews(recipe().ingredients, LIST, {
      servings: 2,
      language: "en",
      region: "all",
    });

    expect(oats).toStrictEqual({
      name: "Rolled oats",
      quantity: { main: "90 g", hint: "1 cup" },
      detail: "in India: poha",
    });
    expect(milk).toStrictEqual({
      name: "Milk",
      quantity: { main: "400 ml", hint: "1½ cups" },
    });
    expect(banana?.quantity.hint).toBe("1 banana");
  });

  it("swaps in a Substitute for the chosen Region and scales", () => {
    const [oats] = lineViews(recipe().ingredients, LIST, {
      servings: 4,
      language: "ru",
      region: "india",
    });

    expect(oats).toStrictEqual({
      name: "Поха",
      quantity: { main: "180 г", hint: "1¾ стакана" },
      detail: "в оригинале: овсяные хлопья",
    });
  });

  it("shows notes and optional lines", () => {
    const [line] = lineViews(
      [
        {
          ingredient: "almonds",
          amount: 30,
          optional: true,
          note: { en: "chopped", ru: "рубленый" },
        },
      ],
      LIST,
      { servings: 2, language: "en", region: "europe" },
    );

    expect(line?.detail).toBe("chopped; optional");
  });

  it("falls back to the id for an unknown Ingredient", () => {
    const [line] = lineViews([{ ingredient: "mystery" }], LIST, {
      servings: 2,
      language: "en",
      region: "all",
    });

    expect(line).toStrictEqual({ name: "Mystery", quantity: { main: "" } });
  });
});

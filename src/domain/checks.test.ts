import { describe, expect, it } from "vitest";
import {
  checkArticleLanguages,
  checkIngredientList,
  checkRecipe,
} from "./checks.ts";
import { LIST, recipe } from "./fixtures.test-helper.ts";

describe("checkRecipe", () => {
  it("accepts a valid Recipe", () => {
    expect(checkRecipe("porridge", recipe(), LIST)).toStrictEqual([]);
  });

  it("rejects a Recipe over 60 minutes", () => {
    expect(checkRecipe("slow", recipe({ minutes: 61 }), LIST)).toStrictEqual([
      'Recipe "slow" takes 61 minutes; it must take 1 to 60.',
    ]);
  });

  it("rejects missing text and empty steps", () => {
    const noSteps = recipe({
      en: { title: "", summary: "x", steps: [] },
    });

    expect(checkRecipe("bare", noSteps, LIST)).toStrictEqual([
      'Recipe "bare" has no en title.',
      'Recipe "bare" needs at least one non-empty en step.',
    ]);
  });

  it("rejects unknown Ingredients and bad quantities", () => {
    const bad = recipe({
      ingredients: [
        { ingredient: "dragonfruit", amount: 10 },
        { ingredient: "banana", amount: -1 },
      ],
    });

    expect(checkRecipe("bad", bad, LIST)).toStrictEqual([
      'Recipe "bad" uses unknown Ingredient "dragonfruit".',
      'Recipe "bad" has a non-positive quantity of "banana".',
    ]);
  });

  it("rejects a Substitute that is not available in its Region", () => {
    const wrong = recipe({
      ingredients: [{ ingredient: "poha", substitutes: { europe: "poha" } }],
    });

    expect(checkRecipe("wrong", wrong, LIST)).toStrictEqual([
      'Recipe "wrong": Substitute "poha" for "poha" is not available in europe.',
    ]);
  });

  it("rejects a Recipe with no Ingredients", () => {
    expect(
      checkRecipe("empty", recipe({ ingredients: [] }), LIST),
    ).toStrictEqual(['Recipe "empty" has no Ingredients.']);
  });
});

describe("checkIngredientList", () => {
  it("accepts a valid list", () => {
    expect(checkIngredientList(LIST)).toStrictEqual([]);
  });

  it("reports every problem with an Ingredient", () => {
    expect(
      checkIngredientList({
        broth: {
          name: { en: "broth", ru: "" },
          regions: [],
          pranic: "negative",
          measure: "liquid",
          gramsPerCup: 0,
          pieceGrams: 10,
          contains: ["meat"],
        },
      }),
    ).toStrictEqual([
      'Ingredient "broth" has no ru name.',
      'Ingredient "broth" is not available in any Region.',
      'Ingredient "broth" is a liquid and cannot have gramsPerCup.',
      'Ingredient "broth" needs both pieceGrams and pieceNames, or neither.',
      'Ingredient "broth" has a non-positive weight.',
      'Ingredient "broth" is not vegetarian (contains egg or meat).',
    ]);
  });
});

describe("checkArticleLanguages", () => {
  it("requires every Article in both Languages", () => {
    expect(
      checkArticleLanguages([
        { slug: "spices", language: "en" },
        { slug: "spices", language: "ru" },
        { slug: "tips", language: "ru" },
      ]),
    ).toStrictEqual(['Article "tips" has no en version.']);
  });
});

import { describe, expect, it } from "vitest";
import { nutritionPerServing } from "./nutrition.ts";
import type { IngredientList } from "./types.ts";

const ingredients: IngredientList = {
  food: {
    name: { en: "food", ru: "еда" },
    measure: "solid",
    regions: ["india"],
    pranic: "pranic",
  },
};
const profiles = { food: { calories: 200, protein: 10, fat: 4, carbs: 20 } };

describe("nutritionPerServing", () => {
  it("calculates per serving and skips small spices and water", () => {
    expect(
      nutritionPerServing(
        [
          { ingredient: "food", amount: 200 },
          { ingredient: "cumin", amount: 2 },
          { ingredient: "water", amount: 100 },
        ],
        ingredients,
        profiles,
      ),
    ).toStrictEqual(profiles.food);
  });

  it("does not report incomplete or wholly unmeasured ingredients", () => {
    expect(
      nutritionPerServing(
        [
          { ingredient: "food", amount: 100 },
          { ingredient: "missing", amount: 10 },
        ],
        ingredients,
        profiles,
      ),
    ).toBeUndefined();
    expect(
      nutritionPerServing([{ ingredient: "food" }], ingredients, profiles),
    ).toBeUndefined();
    expect(
      nutritionPerServing(
        [{ ingredient: "cumin", amount: 10 }],
        ingredients,
        profiles,
      ),
    ).toBeUndefined();
  });

  it("omits optional ingredients and unmeasured spices", () => {
    expect(
      nutritionPerServing(
        [
          { ingredient: "food", amount: 200 },
          { ingredient: "honey", optional: true },
          { ingredient: "salt" },
        ],
        ingredients,
        profiles,
      ),
    ).toStrictEqual(profiles.food);
  });

  it("converts liquid volume to weight before calculating nutrition", () => {
    const liquid: IngredientList = {
      drink: {
        name: { en: "drink", ru: "напиток" },
        measure: "liquid",
        regions: ["india"],
        pranic: "pranic",
      },
    };

    expect(
      nutritionPerServing([{ ingredient: "drink", amount: 200 }], liquid, {
        drink: { ...profiles.food, gramsPerMl: 0.9 },
      }),
    ).toStrictEqual({ calories: 180, protein: 9, fat: 3.6, carbs: 18 });
    expect(
      nutritionPerServing([{ ingredient: "drink", amount: 200 }], liquid, {
        drink: profiles.food,
      }),
    ).toBeUndefined();
  });

  it("omits ingredients added to taste and strained spices", () => {
    expect(
      nutritionPerServing(
        [
          { ingredient: "food", amount: 200 },
          { ingredient: "honey" },
          { ingredient: "black-tea", amount: 6 },
        ],
        ingredients,
        profiles,
      ),
    ).toStrictEqual(profiles.food);
  });

  it("includes suggested quantities for required and optional ingredients", () => {
    expect(
      nutritionPerServing(
        [{ ingredient: "food", suggestedAmount: 200 }],
        ingredients,
        profiles,
      ),
    ).toStrictEqual(profiles.food);
    expect(
      nutritionPerServing(
        [
          { ingredient: "food", amount: 200 },
          { ingredient: "food", suggestedAmount: 100, optional: true },
        ],
        ingredients,
        profiles,
      ),
    ).toStrictEqual({ calories: 300, protein: 15, fat: 6, carbs: 30 });
  });

  it("includes optional ingredients with specified quantities", () => {
    expect(
      nutritionPerServing(
        [
          { ingredient: "food", amount: 100 },
          { ingredient: "food", amount: 100, optional: true },
        ],
        ingredients,
        profiles,
      ),
    ).toStrictEqual(profiles.food);
  });
});

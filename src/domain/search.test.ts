import { describe, expect, it } from "vitest";
import { matchesQuery, searchWords } from "./search.ts";

describe("search", () => {
  it("splits text into lower-case words and folds ё", () => {
    expect(searchWords("Свёкла, Beetroot-salad!")).toStrictEqual([
      "свекла",
      "beetroot",
      "salad",
    ]);
  });

  it("matches every query word as a word prefix", () => {
    const words = searchWords("Салат из свёклы с орехами");

    expect(matchesQuery("свекл", words)).toBe(true);
    expect(matchesQuery("салат орех", words)).toBe(true);
    expect(matchesQuery("салат морковь", words)).toBe(false);
    expect(matchesQuery("", words)).toBe(true);
  });
});

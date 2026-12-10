/** Lower-cases, folds ё to е and splits text into searchable words. */
export const searchWords = (text: string): readonly string[] =>
  text
    .toLowerCase()
    .replaceAll("ё", "е")
    .split(/[^\p{L}\p{N}]+/u)
    .filter((word) => word !== "");

/**
 * Whether every word of a query starts some word of a document. Prefix matching
 * also covers Russian word endings: "свекл" finds "свекла" and "свеклы".
 */
export const matchesQuery = (
  query: string,
  documentWords: readonly string[],
): boolean =>
  searchWords(query).every((queryWord) =>
    documentWords.some((word) => word.startsWith(queryWord)),
  );

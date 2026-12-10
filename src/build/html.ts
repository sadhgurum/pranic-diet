/** HTML that is already safe to insert as is. */
export class SafeHtml {
  readonly value: string;

  constructor(value: string) {
    this.value = value;
  }

  toString(): string {
    return this.value;
  }
}

const ESCAPES: Readonly<Record<string, string>> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/** Escapes text for HTML content and attribute values. */
export const escapeHtml = (text: string): string =>
  text.replaceAll(/[&<>"']/gu, (character) => ESCAPES[character] ?? character);

/** Marks trusted HTML, such as rendered Markdown, to be inserted unescaped. */
export const raw = (value: string): SafeHtml => new SafeHtml(value);

const render = (value: unknown): string => {
  if (value instanceof SafeHtml) return value.value;
  if (Array.isArray(value)) return value.map((item) => render(item)).join("");
  if (value === undefined || value === null || value === false) return "";
  if (typeof value === "string") return escapeHtml(value);
  if (typeof value === "number") return String(value);
  return escapeHtml(JSON.stringify(value));
};

/**
 * Builds HTML from a template. Interpolated strings are escaped; SafeHtml and
 * arrays of SafeHtml are inserted as is; undefined, null and false are dropped.
 */
export const html = (
  strings: TemplateStringsArray,
  ...values: readonly unknown[]
): SafeHtml =>
  new SafeHtml(
    strings.reduce(
      (result, part, index) =>
        result + part + (index < values.length ? render(values[index]) : ""),
      "",
    ),
  );

/** JSON for an inline `<script type="application/json">`, safe from `</script>`. */
export const inlineJson = (value: unknown): SafeHtml =>
  raw(JSON.stringify(value).replaceAll("<", String.raw`<`));

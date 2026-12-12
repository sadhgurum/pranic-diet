import { mkdtemp, readFile, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { BuildError, buildSite } from "../src/build/site.ts";
import type { Site } from "../src/build/model.ts";
import { renderSite } from "../src/build/render.ts";

const FIXTURES = join(import.meta.dirname, "fixtures");
let out = "";
let site: Site;

const read = async (path: string): Promise<string> =>
  readFile(join(out, path), "utf8");

const exists = async (path: string): Promise<boolean> =>
  stat(join(out, path))
    .then(() => true)
    .catch(() => false);

beforeAll(async () => {
  out = await mkdtemp(join(tmpdir(), "pranic-diet-"));
  site = await buildSite({
    contentDir: join(FIXTURES, "content"),
    outDir: out,
    base: "/pranic-diet/",
  });
}, 30_000);

afterAll(async () => {
  await rm(out, { recursive: true, force: true });
});

describe("build", () => {
  it("provides social previews for the root, translated pages, Recipes and Articles", () => {
    const pages = renderSite({
      ...site,
      photos: ["site-preview.jpg", "porridge.jpg", "pranic-food.jpg"],
      recipes: site.recipes.map((entry) =>
        Object.assign(structuredClone(entry), {
          recipe: { ...entry.recipe, photo: "porridge.jpg" },
        }),
      ),
      articles: site.articles.map((article) =>
        Object.assign(structuredClone(article), {
          photo: "pranic-food.jpg",
        }),
      ),
    });
    const root = pages.get("index.html");

    expect(root).toContain(
      '<meta property="og:url" content="https://sadhgurum.github.io/pranic-diet/">',
    );
    expect(root).toContain(
      '<meta name="twitter:image" content="https://sadhgurum.github.io/pranic-diet/photos/site-preview.jpg">',
    );
    expect(root).toContain(
      '<meta property="og:description" content="Quick, simple vegetarian recipes and food articles, inspired by Isha recipes and Sadhguru’s talks.">',
    );

    const russian = pages.get("ru/index.html");

    expect(russian).toContain(
      '<meta property="og:url" content="https://sadhgurum.github.io/pranic-diet/ru/">',
    );
    expect(russian).toContain(
      '<meta property="og:description" content="Быстрые и простые вегетарианские рецепты и статьи о питании, вдохновленные рецептами Иши и беседами Садхгуру.">',
    );
    expect(pages.get("en/recipes/oat-porridge/index.html")).toContain(
      '<meta property="og:image" content="https://sadhgurum.github.io/pranic-diet/photos/porridge.jpg">',
    );
    expect(pages.get("en/articles/pranic-food/index.html")).toContain(
      '<meta name="twitter:image" content="https://sadhgurum.github.io/pranic-diet/photos/pranic-food.jpg">',
    );
    expect(pages.get("en/about/index.html")).toContain(
      '<meta property="og:image" content="https://sadhgurum.github.io/pranic-diet/photos/site-preview.jpg">',
    );
  });

  it("writes every page in both Languages", async () => {
    const paths = [
      "",
      "recipes/",
      "recipes/oat-porridge/",
      "recipes/garlic-toast/",
      "categories/breakfast/",
      "categories/snack/",
      "articles/",
      "articles/pranic-food/",
      "about/",
    ];
    const written = await Promise.all(
      ["en", "ru"].flatMap((language) =>
        paths.map(async (path) => exists(`${language}/${path}index.html`)),
      ),
    );

    expect(written.every(Boolean)).toBe(true);
    await expect(exists("categories/main/index.html")).resolves.toBe(false);
    await expect(exists("index.html")).resolves.toBe(true);
    await expect(exists("404.html")).resolves.toBe(true);
    await expect(exists("assets/site.js")).resolves.toBe(true);
    await expect(exists("assets/site.css")).resolves.toBe(true);
    await expect(exists("assets/fonts/IshaHand-Regular.woff2")).resolves.toBe(
      true,
    );
  });

  it("writes Recipe data with Regions, Substitutes, Tags and notices", async () => {
    const recipes: unknown = JSON.parse(await read("data/recipes.json"));

    expect(recipes).toMatchObject([
      {
        slug: "oat-porridge",
        regions: ["india", "europe", "russia"],
        tags: ["one-pot", "vegan", "nut-free", "under-15-min"],
        negative: [],
        ingredients: [
          { ingredient: "oats", substitutes: { india: "poha" } },
          {},
          {},
        ],
        ru: { title: "Каша с бананом" },
      },
      {
        slug: "garlic-toast",
        tags: ["vegan", "nut-free"],
        negative: ["garlic"],
      },
    ]);
  });

  it("renders a Recipe page with quantities, hints and Substitutes", async () => {
    const page = await read("en/recipes/oat-porridge/index.html");

    expect(page).toContain("<h1>Banana porridge</h1>");
    expect(page).toContain(
      '<span class="ingredient-amount">90 g <span class="hint">(1 cup)</span></span>',
    );
    expect(page).toContain("in India: poha");
    expect(page).toContain(
      "Made by Isha volunteers. Not an official Isha Foundation site.",
    );
  });

  it("shows Variations in the Recipe's Language when present", async () => {
    const english = await read("en/recipes/oat-porridge/index.html");
    const russian = await read("ru/recipes/oat-porridge/index.html");
    const withoutVariations = await read("en/recipes/garlic-toast/index.html");

    expect(english).toContain("<h2>Variations</h2>");
    expect(english).toContain(
      "Mash the banana &amp; stir it through the oats.",
    );
    expect(russian).toContain("<h2>Варианты приготовления</h2>");
    expect(russian).toContain("Разомните банан и смешайте с хлопьями.");
    expect(withoutVariations).not.toContain("<h2>Variations</h2>");
  });

  it.each([
    ["en", "ru"],
    ["ru", "en"],
  ] as const)(
    "shows the %s code and links to the same Recipe in %s",
    async (language, other) => {
      const path = "recipes/oat-porridge/";
      const page = await read(`${language}/${path}index.html`);
      const picker = page
        .split('<details class="language-picker">')[1]
        ?.split("</details>")[0];

      expect(picker).toContain(`<span>${language.toUpperCase()}</span>`);
      expect(picker).toContain(
        `data-language-link="${language}" hreflang="${language}" lang="${language}" href="/pranic-diet/${language}/${path}" aria-current="page"`,
      );
      expect(picker).toContain(
        `data-language-link="${other}" hreflang="${other}" lang="${other}" href="/pranic-diet/${other}/${path}">`,
      );
    },
  );

  it("adds the notice to Recipes with Negative-pranic ingredients", async () => {
    const page = await read("ru/recipes/garlic-toast/index.html");

    expect(page).toContain("Содержит: чеснок.");
    expect(page).toContain('href="/pranic-diet/ru/articles/pranic-food/"');
  });

  it("renders Markdown Articles", async () => {
    const page = await read("en/articles/pranic-food/index.html");

    expect(page).toContain("<strong>give</strong>");
  });

  it("fails with a readable message when content breaks a rule", async () => {
    const failed = buildSite({
      contentDir: join(FIXTURES, "bad-content"),
      outDir: join(out, "bad"),
      base: "/",
    });

    await expect(failed).rejects.toBeInstanceOf(BuildError);
    await expect(failed).rejects.toThrow(
      [
        "The content has 3 problem(s):",
        '  - Recipe "slow-stew" takes 90 minutes; it must take 1 to 60.',
        '  - Recipe "slow-stew" uses unknown Ingredient "dragonfruit".',
        '  - Recipe "slow-stew" names photo "stew.avif", which is not in content/photos.',
      ].join("\n"),
    );
  });
});

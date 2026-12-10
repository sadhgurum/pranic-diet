# Coding standards

Rules for anyone (agent or human) changing this repo. Read `GLOSSARY.md` and `docs/adr/` first.

## Stack

- Node 26, npm, TypeScript run with `tsx`. No UI framework (ADR-0002).
- Biome formats; oxlint lints; `tsc` typechecks; Vitest tests; dependency-cruiser enforces boundaries.
- CI on `main` pushes and PRs: `format:check → typecheck → lint → test → build`; `main` deploys to GitHub Pages.

## The straitjacket

- Every oxlint category (correctness, suspicious, pedantic, perf, style) is an error, type-aware, plus cherry-picked `restriction` rules (config adapted from mattpocock/sandcastle).
- **Never write a lint disable comment and never add a per-file rule override.** Fix the code instead. Unused disable directives are errors.
- The only relaxation is the `content/**` override for rules meaningless on data (ADR-0003). Don't widen it.
- tsconfig is strict, including `noUncheckedIndexedAccess`, `verbatimModuleSyntax`, `erasableSyntaxOnly`, `noEmitOnError`.
- Pre-commit (husky + lint-staged) formats staged files with Biome.

## Where code lives

| Folder         | Runs in  | May import                             | Holds                                                                                     |
| -------------- | -------- | -------------------------------------- | ----------------------------------------------------------------------------------------- |
| `src/domain/`  | anywhere | nothing outside itself                 | Pure logic: Servings scaling, Display hints, Region matching, Substitutes, content checks |
| `src/build/`   | Node     | `src/domain/`, `content/`              | Reads content, writes static pages and JSON                                               |
| `src/browser/` | DOM      | `src/domain/`                          | Search, filters, Region selector, Servings calculator                                     |
| `content/`     | —        | domain types, `content/ingredients.ts` | Recipes and Ingredients (TypeScript data), Articles (Markdown)                            |

`src/browser/` never imports `src/build/`. Build-time pages and the browser calculator must use the same `src/domain/` functions so they never disagree.

## Tests

- `src/domain/` is unit tested thoroughly; CI enforces a 90% coverage floor on it.
- One test runs the full build against a small fixture content set.

## Content rules

- Use glossary terms in code and copy: Recipe, Ingredient, Substitute, Region, Servings, Canonical quantity, Display hint.
- Canonical quantities are grams or millilitres for 2 Servings. Pieces, spoons and 250 ml cups are Display hints only, never stored.
- Every Recipe and Article exists in English and Russian; the build fails otherwise.
- Recipes are vegetarian (no eggs; dairy allowed). Negative-pranic Ingredients are allowed for now and are disclosed automatically.
- Isha-book recipes are rewritten in our own words. No per-recipe source credits; credit lives on the About page only.
- Every visible string goes through the Isha writing skill for its Language (`isha-style-writing-english` / `isha-style-writing-russian`). English uses British spelling.
- Never invent or paraphrase Sadhguru quotes. The site never passes as an official Isha Foundation page and never uses the Isha logo.

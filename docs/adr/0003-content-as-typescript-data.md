# Recipes and Ingredients are TypeScript data files

Content is written and edited mostly by agents, rarely by hand, so we optimised for catching mistakes over hand-editing comfort. Each Recipe is `content/recipes/<slug>.ts` exporting `{ … } satisfies Recipe`, and Ingredient ids are a literal union derived from `content/ingredients.ts`, so a misspelt Ingredient, a missing Language block or an unknown Category is a type error. Articles stay Markdown (`<slug>.en.md` / `<slug>.ru.md`) because they are mostly prose.

## Considered Options

- **YAML** + Valibot: nicest to hand-edit, but implicit typing pitfalls and errors only at build time.
- **JSON** + Valibot: no pitfalls, but errors only at build time and a schema library to carry.
- **TOML**: no advantage over JSON for agent-edited content.

## Consequences

- `content/**` is the one place the lint straitjacket is relaxed, and only for rules meaningless on data (e.g. `no-magic-numbers`, `sort-keys`, `max-lines`); typecheck and formatting apply in full.
- dependency-cruiser restricts `content/` to importing domain types and `content/ingredients.ts`, and lint forbids functions there, so data files stay data.
- Rules types cannot express (total time ≤ 60 min, quantities > 0, at least one step) are checked by a small function in `src/domain/` run by the build; no schema library.
- The build discovers Recipe files by globbing `content/recipes/*.ts`; there is no hand-kept index. The browser never sees TypeScript content, only JSON the build emits.

// Biome formats staged files only (its linter is off; oxlint owns linting).
const config = {
  "*.{ts,js,mjs,json,md,css}": "biome format --write --no-errors-on-unmatched",
};

export default config;

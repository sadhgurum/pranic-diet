// Import boundaries. See docs/agents/coding-standards.md, "Where code lives".

/** @type {import('dependency-cruiser').IConfiguration} */
const config = {
  forbidden: [
    {
      name: "domain-is-pure",
      comment:
        "src/domain is pure logic: it imports nothing outside itself (no Node, no DOM helpers, no content).",
      severity: "error",
      from: { path: "^src/domain/" },
      to: { pathNot: "^src/domain/" },
    },
    {
      name: "browser-not-build",
      comment:
        "Browser code never imports build code, content or Node built-ins.",
      severity: "error",
      from: { path: "^src/browser/" },
      to: { path: "^(src/build/|content/)" },
    },
    {
      name: "browser-no-node",
      comment: "Browser code runs in the DOM, never in Node.",
      severity: "error",
      from: { path: "^src/browser/" },
      to: { dependencyTypes: ["core"] },
    },
    {
      name: "content-is-data",
      comment:
        "Content imports only domain types and the Ingredient list (ADR-0003).",
      severity: "error",
      from: { path: "^content/" },
      to: {
        pathNot: ["^src/domain/types[.]ts$", "^content/ingredients[.]ts$"],
      },
    },
    {
      name: "src-not-from-tests",
      comment: "Shipped code never imports from tests/.",
      severity: "error",
      from: { path: "^(src|content)/" },
      to: { path: "^tests/" },
    },
    {
      name: "no-circular",
      severity: "error",
      from: {},
      to: { circular: true },
    },
  ],
  options: {
    doNotFollow: { path: "node_modules" },
    exclude: { path: "^(node_modules|dist|coverage)/" },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: "tsconfig.json" },
    enhancedResolveOptions: {
      extensions: [".ts", ".js", ".mjs", ".json"],
    },
  },
};

export default config;

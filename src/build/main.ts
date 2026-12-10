import { join } from "node:path";
import { parseArgs } from "node:util";
import { BuildError, buildSite } from "./site.ts";

const { values } = parseArgs({
  options: {
    base: { type: "string", default: "/pranic-diet/" },
    out: { type: "string", default: "dist" },
    content: { type: "string", default: "content" },
  },
});

try {
  const site = await buildSite({
    contentDir: join(process.cwd(), values.content),
    outDir: join(process.cwd(), values.out),
    base: values.base,
  });
  console.log(
    `Built ${String(site.recipes.length)} recipes and ${String(site.articles.length / 2)} articles into ${values.out}/.`,
  );
} catch (error) {
  if (!(error instanceof BuildError)) throw error;
  console.error(error.message);
  process.exitCode = 1;
}

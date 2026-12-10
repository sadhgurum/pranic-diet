import { copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { build } from "esbuild";

const ROOT = join(import.meta.dirname, "..", "..");
const BROWSER = join(ROOT, "src", "browser");
const FONTSOURCE = join(ROOT, "node_modules", "@fontsource");

const FONT_STYLES = [
  ["literata", ["400-normal", "400-italic", "600-normal", "700-normal"]],
  ["fira-sans", ["400-normal", "500-normal", "600-normal"]],
] as const;

const FONT_FILES = FONT_STYLES.flatMap(([family, styles]) =>
  ["latin", "cyrillic"].flatMap((subset) =>
    styles.map((style) => `${family}/files/${family}-${subset}-${style}.woff2`),
  ),
);

/** Font files the stylesheet loads: [source, name in assets/fonts]. */
const FONTS: readonly (readonly [string, string])[] = [
  ...FONT_FILES.map(
    (file) => [join(FONTSOURCE, file), file.split("/").at(-1) ?? file] as const,
  ),
  [join(BROWSER, "fonts", "IshaHand-Regular.woff2"), "IshaHand-Regular.woff2"],
];

/** Writes the stylesheet, browser script, fonts and icon into `outDir/assets`. */
export const writeAssets = async (outDir: string): Promise<void> => {
  const assets = join(outDir, "assets");
  await mkdir(join(assets, "fonts"), { recursive: true });
  await Promise.all([
    copyFile(join(BROWSER, "site.css"), join(assets, "site.css")),
    copyFile(join(BROWSER, "favicon.svg"), join(assets, "favicon.svg")),
    ...FONTS.map(async ([from, name]) =>
      copyFile(from, join(assets, "fonts", name)),
    ),
    build({
      entryPoints: [join(BROWSER, "main.ts")],
      bundle: true,
      format: "esm",
      target: "es2022",
      minify: true,
      outfile: join(assets, "site.js"),
      logLevel: "silent",
    }),
  ]);
};

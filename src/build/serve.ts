import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { parseArgs } from "node:util";

/** A tiny static server for `npm run preview`. Not used in production. */

const ROOT = join(process.cwd(), "dist");
const DEFAULT_PORT = "4321";
const MAX_PORT = 65_535;
const { values } = parseArgs({
  options: { port: { type: "string", default: DEFAULT_PORT } },
});
const port = Number(values.port);
const TYPES: Readonly<Record<string, string>> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
};

const fileFor = (url: string): string => {
  const path = normalize(decodeURIComponent(new URL(url, "http://x").pathname));
  const file = join(ROOT, path);
  return path.endsWith("/") ? join(file, "index.html") : file;
};

const server = createServer((request, response) => {
  const file = fileFor(request.url ?? "/");
  readFile(file.startsWith(ROOT) ? file : join(ROOT, "404.html"))
    .then((body) => {
      response.writeHead(200, {
        "content-type": TYPES[extname(file)] ?? "application/octet-stream",
      });
      response.end(body);
      return undefined;
    })
    .catch(async () => {
      response.writeHead(404, { "content-type": TYPES[".html"] });
      response.end(await readFile(join(ROOT, "404.html")));
    });
});

server.on("error", (error: NodeJS.ErrnoException) => {
  if (error.code !== "EADDRINUSE") throw error;
  console.error(
    `Port ${String(port)} is already in use. Choose a free port with npm run preview -- --port <port>.`,
  );
  process.exitCode = 1;
});

if (/^\d+$/u.test(values.port) && port >= 1 && port <= MAX_PORT) {
  server.listen(port, () => {
    console.log(`Preview at http://localhost:${String(port)}/`);
  });
} else {
  console.error(`Choose a preview port between 1 and ${String(MAX_PORT)}.`);
  process.exitCode = 1;
}

import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";

/** A tiny static server for `npm run preview`. Not used in production. */

const ROOT = join(process.cwd(), "dist");
const PORT = 4321;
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

createServer((request, response) => {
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
}).listen(PORT, () => {
  console.log(`Preview at http://localhost:${String(PORT)}/`);
});

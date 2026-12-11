import { spawn } from "node:child_process";
import { once } from "node:events";
import { watch } from "node:fs";
import { readFile } from "node:fs/promises";
import type { IncomingMessage, ServerResponse } from "node:http";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { parseArgs } from "node:util";

/** A tiny static server for `npm run preview`. Not used in production. */

const ROOT = join(process.cwd(), "dist");
const BUILD = join(import.meta.dirname, "main.ts");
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

let dirty = true;
let building: Promise<void> | undefined;

const markDirty = (): void => {
  dirty = true;
};

const rebuild = async (): Promise<void> => {
  dirty = false;
  const child = spawn(process.execPath, [BUILD, "--base", "/"], {
    stdio: "inherit",
  });
  await once(child, "close");
  if (child.exitCode !== 0) {
    throw new Error("Preview build exited unsuccessfully.");
  }
  if (dirty) await rebuild();
};

const ensureBuilt = async (): Promise<void> => {
  if (building !== undefined) return building;
  if (!dirty) return;
  building = rebuild();
  try {
    await building;
  } catch (error: unknown) {
    dirty = true;
    throw error;
  } finally {
    building = undefined;
  }
};

const serve = async (
  request: IncomingMessage,
  response: ServerResponse,
): Promise<void> => {
  response.setHeader("cache-control", "no-store");
  try {
    await ensureBuilt();
  } catch (error: unknown) {
    console.error(error);
    response.writeHead(503, { "content-type": "text/plain; charset=utf-8" });
    response.end("Preview build failed. Check the terminal for details.");
    return;
  }

  const file = fileFor(request.url ?? "/");
  await readFile(file.startsWith(ROOT) ? file : join(ROOT, "404.html"))
    .then((body) => {
      response.writeHead(200, {
        "content-type": TYPES[extname(file)] ?? "application/octet-stream",
      });
      response.end(body);
      return undefined;
    })
    .catch(async () => {
      const body = await readFile(join(ROOT, "404.html"));
      response.writeHead(404, { "content-type": TYPES[".html"] });
      response.end(body);
    });
};

const handleRequest = async (
  request: IncomingMessage,
  response: ServerResponse,
): Promise<void> => {
  try {
    await serve(request, response);
  } catch (error: unknown) {
    console.error(error);
    response.writeHead(500);
    response.end();
  }
};

const server = createServer((request, response) => {
  void handleRequest(request, response);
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
    for (const folder of ["src", "content"]) {
      const watcher = watch(folder, { recursive: true }, markDirty);
      server.on("close", () => {
        watcher.close();
      });
    }
    console.log(`Preview at http://localhost:${String(port)}/`);
  });
} else {
  console.error(`Choose a preview port between 1 and ${String(MAX_PORT)}.`);
  process.exitCode = 1;
}

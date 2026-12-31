import { createReadStream, existsSync, statSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));

function getRootDirectory() {
  const flagIndex = process.argv.indexOf("--root");
  const requestedRoot =
    flagIndex >= 0 ? process.argv[flagIndex + 1] : undefined;
  const rootDirectory = resolve(projectRoot, requestedRoot ?? ".");
  if (
    rootDirectory !== projectRoot &&
    !rootDirectory.startsWith(projectRoot + sep)
  ) {
    throw new Error("The preview root must stay inside the repository.");
  }
  return rootDirectory;
}

const rootDirectory = getRootDirectory();
const mimeTypes = new Map([
  [".css", "text/css; charset=utf-8"],
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".txt", "text/plain; charset=utf-8"],
  [".webp", "image/webp"],
  [".woff2", "font/woff2"],
  [".xml", "application/xml; charset=utf-8"],
]);

function getPort() {
  const flagIndex = process.argv.indexOf("--port");
  const value = flagIndex >= 0 ? process.argv[flagIndex + 1] : undefined;
  const port = Number(value ?? process.env.PORT ?? 4173);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("Port must be an integer from 1 to 65535.");
  }
  return port;
}

const headersConfig = JSON.parse(
  await readFile(join(projectRoot, "vercel.json"), "utf8"),
).headers;

const server = createServer((request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(
      new URL(request.url, "http://localhost").pathname,
    );
  } catch {
    response.writeHead(400).end("Bad request");
    return;
  }

  const relativePath = normalize(pathname.replace(/^\/+/, ""));
  if (
    relativePath
      .split(/[\\/]+/)
      .some((part) => part === ".git" || part.startsWith(".env"))
  ) {
    response.writeHead(404).end("Not found");
    return;
  }

  const requestedFile = resolve(
    rootDirectory,
    !relativePath || relativePath === "." ? "index.html" : relativePath,
  );
  if (
    requestedFile !== rootDirectory &&
    !requestedFile.startsWith(rootDirectory + sep)
  ) {
    response.writeHead(403).end("Forbidden");
    return;
  }

  if (!existsSync(requestedFile) || !statSync(requestedFile).isFile()) {
    response.writeHead(404).end("Not found");
    return;
  }

  const responseHeaders = {
    "Content-Type":
      mimeTypes.get(extname(requestedFile).toLowerCase()) ??
      "application/octet-stream",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  };
  for (const rule of headersConfig) {
    if (rule.source === "/(.*)") {
      for (const header of rule.headers)
        responseHeaders[header.key] = header.value;
    }
  }

  response.writeHead(200, responseHeaders);
  if (request.method === "HEAD") {
    response.end();
    return;
  }
  createReadStream(requestedFile).pipe(response);
});

const port = getPort();
server.listen(port, "127.0.0.1", () => {
  process.stdout.write(`Portfolio available at http://127.0.0.1:${port}/\n`);
});

function shutdown() {
  server.close(() => process.exit(0));
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

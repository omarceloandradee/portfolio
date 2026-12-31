import assert from "node:assert/strict";
import { readdir, stat } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = resolve(repositoryRoot, "dist");
const expectedEntries = [
  "img",
  "index.html",
  "main.js",
  "robots.txt",
  "sitemap.xml",
  "styles.css",
  "theme-init.js",
].sort();
const actualEntries = (await readdir(outputDirectory)).sort();

assert.deepEqual(
  actualEntries,
  expectedEntries,
  "The public output contains an unexpected or missing top-level entry.",
);
assert.equal(
  (await stat(resolve(outputDirectory, "img"))).isDirectory(),
  true,
  "The public image directory is missing.",
);

process.stdout.write(
  `Public output allowlist passed: ${actualEntries.join(", ")}.\n`,
);

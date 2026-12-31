import { cp, mkdir, rm } from "node:fs/promises";
import { dirname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = resolve(repositoryRoot, "dist");

if (!outputDirectory.startsWith(`${repositoryRoot}${sep}`)) {
  throw new Error(
    "The static output directory must stay inside the repository.",
  );
}

const publicFiles = [
  "index.html",
  "main.js",
  "robots.txt",
  "sitemap.xml",
  "styles.css",
  "theme-init.js",
];

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });

for (const file of publicFiles) {
  await cp(resolve(repositoryRoot, file), resolve(outputDirectory, file));
}

await cp(resolve(repositoryRoot, "img"), resolve(outputDirectory, "img"), {
  recursive: true,
});

process.stdout.write(
  `Built the static site in ${outputDirectory} from an explicit file allowlist.\n`,
);

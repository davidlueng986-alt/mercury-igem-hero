import { access, readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const entryFiles = ["index.html", "src/mercury-hero.css", "src/mercury-hero.js"];
const missing = [];
const references = new Set();
let forbiddenRuntimeReference = false;

for (const relativeFile of entryFiles) {
  const absoluteFile = path.join(projectRoot, relativeFile);
  const source = await readFile(absoluteFile, "utf8");
  forbiddenRuntimeReference ||= source.includes("assets/source/");
  const fileDirectory = path.dirname(absoluteFile);
  const patterns = [
    /(?:src|href)=["']([^"']+)["']/g,
    /url\(["']?([^"')]+)["']?\)/g
  ];

  for (const pattern of patterns) {
    for (const match of source.matchAll(pattern)) {
      const reference = match[1];
      if (
        reference.startsWith("http") ||
        reference.startsWith("#") ||
        reference.startsWith("data:") ||
        reference.startsWith("var(")
      ) {
        continue;
      }

      const absoluteReference = path.resolve(fileDirectory, reference);
      references.add(path.relative(projectRoot, absoluteReference));
      try {
        await access(absoluteReference);
      } catch {
        missing.push(`${relativeFile} -> ${reference}`);
      }
    }
  }
}

if (missing.length > 0) {
  console.error("Missing local references:\n" + missing.map((item) => `- ${item}`).join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Validated ${references.size} local code and asset references.`);
}

const runtimeDirectory = path.join(projectRoot, "assets/runtime");
const runtimeFiles = await readdir(runtimeDirectory);
const webpFiles = runtimeFiles.filter((file) => file.endsWith(".webp"));
let webpBytes = 0;

for (const file of webpFiles) {
  webpBytes += (await stat(path.join(runtimeDirectory, file))).size;
}

console.log(
  `Runtime WebP payload: ${webpFiles.length} files, ${(webpBytes / 1024 / 1024).toFixed(2)} MiB.`
);

if (forbiddenRuntimeReference) {
  console.error("Runtime code must not reference assets/source/ files.");
  process.exitCode = 1;
}

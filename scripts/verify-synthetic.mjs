import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const scanRoots = ["app", "components", "lib", "data", "tests"];
const ignored = new Set([".next", "coverage", "node_modules"]);
const textFile = /\.(?:[cm]?[jt]sx?|json|css)$/i;
const patterns = [
  ["non-reserved email address", /[A-Z0-9._%+-]+@(?!example\.(?:com|org|net)\b)[A-Z0-9.-]+\.[A-Z]{2,}/i],
  ["SSN-shaped data", /\b\d{3}-\d{2}-\d{4}\b/],
  ["phone-shaped data", /(?<!\w)(?:\+?1[-.\s]?)?(?:\(?\d{3}\)?[-.\s]?)\d{3}[-.\s]?\d{4}(?!\w)/],
  ["processing SDK", /(?:@supabase\/supabase-js|@prisma\/client|inngest|openai|@anthropic-ai\/sdk)/],
  ["network request", /\b(?:fetch|axios)\s*\(/],
  ["server action", /["']use server["']/],
  ["data-entry form", /<form\b|onSubmit\s*=/i],
  ["file upload", /type=["']file["']|FormData\s*\(/i]
];

function filesIn(directory) {
  if (!existsSync(directory)) return [];
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return ignored.has(entry.name) ? [] : filesIn(path);
    return entry.isFile() && textFile.test(entry.name) ? [path] : [];
  });
}

const failures = [];
for (const name of scanRoots) {
  for (const file of filesIn(join(root, name))) {
    const contents = readFileSync(file, "utf8");
    for (const [label, pattern] of patterns) {
      if (pattern.test(contents)) failures.push(relative(root, file) + ": " + label);
    }
  }
}

const manifestPath = join(root, "data/prototype/manifest.json");
if (!existsSync(manifestPath)) {
  failures.push("data/prototype/manifest.json is missing");
} else {
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  if (manifest.synthetic !== true || manifest.containsPersonalData !== false) {
    failures.push("manifest does not enforce synthetic-only data");
  }
  if (!Array.isArray(manifest.sources) || !manifest.sources.every((source) => source.kind === "generated")) {
    failures.push("manifest sources are not generated-only");
  }
}

if (failures.length) {
  console.error("Synthetic boundary check failed:\n" + failures.map((item) => "- " + item).join("\n"));
  process.exit(1);
}
console.log("Synthetic-only boundary check passed.");

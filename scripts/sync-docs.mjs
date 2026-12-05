import { cpSync, existsSync, lstatSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, resolve } from "node:path";

const root = process.cwd();
const sourceRoot = resolve(root, process.argv[2] ?? ".sources");
const repositories = [
  { name: "nyte" },
  { name: "nyte-server", api: true },
  { name: "nyte-web", api: true },
  { name: "nyte-ui" }
];
const storybooks = JSON.parse(readFileSync(new URL("../src/data/storybooks.json", import.meta.url), "utf8"));

/** Copy a generated tree without following symlinks from a source checkout. */
function copyDirectory(source, destination) {
  cpSync(source, destination, {
    recursive: true,
    filter: (path) => {
      if (lstatSync(path).isSymbolicLink()) {
        throw new Error(`Symlink not allowed: ${path}`);
      }

      return true;
    }
  });
}

for (const { name, api } of repositories) {
  const guides = resolve(sourceRoot, name, "docs");
  const apiSource = resolve(sourceRoot, name, ".generated", "api");
  if (!existsSync(resolve(guides, "overview.md"))) {
    throw new Error(`Overview missing for ${name}: ${guides}`);
  }
  if (api && !existsSync(resolve(apiSource, "index.md"))) {
    throw new Error(`API reference not generated for ${name}: ${apiSource}`);
  }

  const destination = resolve(root, ".generated", "docs", name);
  rmSync(destination, { recursive: true, force: true });
  mkdirSync(dirname(destination), { recursive: true });
  copyDirectory(guides, destination);
  if (api) {
    copyDirectory(apiSource, resolve(destination, "api"));
  }
  console.log(`Synchronized ${name} documentation`);
}

for (const { repository, stories } of storybooks) {
  const source = resolve(sourceRoot, repository, ".generated", "storybook");
  for (const file of ["index.html", "iframe.html", "index.json"]) {
    if (!existsSync(resolve(source, file))) {
      throw new Error(`Storybook not generated for ${repository}: missing ${file}`);
    }
  }
  const { entries } = JSON.parse(readFileSync(resolve(source, "index.json"), "utf8"));
  for (const { id } of stories) {
    if (entries?.[id]?.type !== "story") {
      throw new Error(`Storybook for ${repository} is missing embedded story "${id}"`);
    }
  }

  const destination = resolve(root, ".generated", "static", "storybook", repository);
  rmSync(destination, { recursive: true, force: true });
  mkdirSync(dirname(destination), { recursive: true });
  copyDirectory(source, destination);

  console.log(`Synchronized ${repository} Storybook`);
}

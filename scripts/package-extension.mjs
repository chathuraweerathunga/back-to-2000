import { cpSync, mkdirSync, rmSync, readdirSync, statSync, existsSync } from "fs";
import { join, relative } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import { execSync } from "child_process";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const outDir = join(root, "release");
const stageDir = join(outDir, "staging");
const outFile = join(outDir, "back-to-2000.zip");

const EXCLUDE = new Set([
  "release",
  "scripts",
  "store",
  ".git",
  ".gitignore",
  "node_modules",
  "README.md",
  "package.json",
  "package-lock.json",
]);

const REQUIRED = [
  "manifest.json",
  "background.js",
  "icons/icon16.png",
  "icons/icon48.png",
  "icons/icon128.png",
];

function shouldInclude(relPath) {
  const parts = relPath.split(/[/\\]/);
  return !parts.some((p) => EXCLUDE.has(p));
}

function copyTree(src, dest, base = root) {
  for (const name of readdirSync(src)) {
    const srcPath = join(src, name);
    const rel = relative(base, srcPath);
    if (!shouldInclude(rel)) continue;

    const destPath = join(dest, name);
    if (statSync(srcPath).isDirectory()) {
      mkdirSync(destPath, { recursive: true });
      copyTree(srcPath, destPath, base);
    } else {
      mkdirSync(dirname(destPath), { recursive: true });
      cpSync(srcPath, destPath);
    }
  }
}

for (const req of REQUIRED) {
  if (!existsSync(join(root, req))) {
    console.error(`Missing required file: ${req}`);
    console.error("Run: node scripts/generate-icons.mjs");
    process.exit(1);
  }
}

rmSync(stageDir, { recursive: true, force: true });
mkdirSync(stageDir, { recursive: true });
copyTree(root, stageDir);

if (existsSync(outFile)) rmSync(outFile);

const zipPath = outFile.replace(/\\/g, "/");
const stagePath = stageDir.replace(/\\/g, "/");

execSync(
  `powershell -NoProfile -Command "Compress-Archive -Path '${stagePath}/*' -DestinationPath '${zipPath}' -Force"`,
  { stdio: "inherit" }
);

rmSync(stageDir, { recursive: true, force: true });

const sizeKb = (statSync(outFile).size / 1024).toFixed(1);
console.log(`\nCreated ${outFile} (${sizeKb} KB)`);
console.log("Upload this file to: https://chrome.google.com/webstore/devconsole");

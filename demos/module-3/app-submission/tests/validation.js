const path = require("path");
const fs = require("fs");

const required = [
  "manifest.json",
  "server.js",
  "public/index.html",
  "assets/icon.svg",
  "assets/screenshot-1.svg",
  "assets/screenshot-2.svg",
  "assets/screenshot-3.svg"
];

const baseDir = path.join(__dirname, "..");
const missing = required.filter((relPath) => !fs.existsSync(path.join(baseDir, relPath)));

if (missing.length > 0) {
  console.error("Validation failed. Missing files:");
  for (const file of missing) {
    console.error(`- ${file}`);
  }
  process.exit(1);
}

console.log("Validation passed. Required submission files are present.");

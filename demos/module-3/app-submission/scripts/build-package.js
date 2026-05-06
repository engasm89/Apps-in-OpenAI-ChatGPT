const fs = require("fs");
const path = require("path");

const baseDir = path.join(__dirname, "..");
const manifestPath = path.join(baseDir, "manifest.json");
const packagePath = path.join(baseDir, "package.json");

if (!fs.existsSync(manifestPath) || !fs.existsSync(packagePath)) {
  console.error("Build package failed: manifest.json or package.json is missing.");
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const pkg = JSON.parse(fs.readFileSync(packagePath, "utf8"));

const output = {
  generatedAt: new Date().toISOString(),
  appName: manifest.name,
  appVersion: manifest.version,
  packageName: pkg.name,
  packageVersion: pkg.version,
  toolIdentity: manifest.chatgpt_integration?.tools || [],
  submissionStatus: manifest.submission?.status || "unknown"
};

const distDir = path.join(baseDir, "dist");
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

const outputPath = path.join(distDir, "submission-package.json");
fs.writeFileSync(outputPath, JSON.stringify(output, null, 2));

console.log(`Build package created at ${outputPath}`);

const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const root = path.join(__dirname, "..");
const sourceDir = path.join(__dirname, "card-logos");
const outputDir = path.join(root, "public", "cards");

async function convert(name) {
  const input = path.join(sourceDir, `${name}.svg`);
  const output = path.join(outputDir, `${name}.png`);
  await sharp(input).resize({ height: 36 }).png().toFile(output);
  console.log(`Created ${output}`);
}

async function main() {
  fs.mkdirSync(outputDir, { recursive: true });
  await Promise.all(["mastercard", "visa", "elo"].map(convert));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

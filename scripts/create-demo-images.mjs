import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const require = createRequire(import.meta.url);
const sharp = createRequire(require.resolve("next/package.json"))("sharp");
const output = path.resolve("public/demo-images");
await mkdir(output, { recursive: true });

for (const [name, width, height, format, transparent] of [
  ["landscape", 1200, 800, "jpeg", false],
  ["portrait", 600, 1400, "png", false],
  ["panorama", 2400, 400, "webp", false],
  ["transparent", 800, 800, "png", true],
  ["tiny", 24, 24, "gif", false],
]) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 800 600">
    ${transparent ? "" : '<rect width="800" height="600" fill="#ece6d8"/>'}
    <circle cx="400" cy="250" r="140" fill="#debdbd"/>
    <path d="M80 500 300 250 470 450 600 280 760 500Z" fill="#7a2626" opacity=".85"/>
    <text x="400" y="560" text-anchor="middle" fill="#141414" font-size="28" font-family="sans-serif">DEMO IMAGE · ${width} × ${height}</text>
  </svg>`;
  const extension = format === "jpeg" ? "jpg" : format;
  await sharp(Buffer.from(svg)).toFormat(format).toFile(path.join(output, `${name}.${extension}`));
  console.log(`${name}.${extension}`);
}

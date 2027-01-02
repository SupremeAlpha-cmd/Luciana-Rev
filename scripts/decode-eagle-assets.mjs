// Eagle logo/OG PNGs are stored as base64 text in assets/eagle/ because the
// GitHub connector used to push this PR cannot carry binary files (verified:
// a pushed PNG was stored as base64 text). This script materialises the exact
// PNGs at their public/app paths before `next build`. To retire it, commit the
// generated PNGs directly and delete assets/eagle/, this script, and the
// build-script prefix + .gitignore entries.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const targets = {
  "logo-eagle.png": ["public/images/logo-eagle.png"],
  "logo-eagle-512.png": ["public/images/logo-eagle-512.png"],
  "og-luciana-eagle.png": ["public/images/og-luciana-eagle.png"],
  "icon-192.png": ["public/icons/icon-192.png"],
  "icon-512.png": ["public/icons/icon-512.png", "src/app/icon.png"],
  "favicon-32.png": ["public/icons/favicon-32.png"],
  "apple-icon.png": ["src/app/apple-icon.png"],
};

for (const [name, destinations] of Object.entries(targets)) {
  const encoded = readFileSync(join(root, "assets/eagle", `${name}.b64`), "utf8");
  const bytes = Buffer.from(encoded.replace(/\s/g, ""), "base64");
  if (bytes.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") {
    throw new Error(`${name}.b64 did not decode to a PNG`);
  }
  for (const destination of destinations) {
    const path = join(root, destination);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, bytes);
  }
}
{
  const encoded = readFileSync(join(root, "assets/founder/founder.jpg.b64"), "utf8");
  const bytes = Buffer.from(encoded.replace(/\s/g, ""), "base64");
  if (bytes.subarray(0, 3).toString("hex") !== "ffd8ff") throw new Error("founder.jpg.b64 did not decode to a JPEG");
  const path = join(root, "public/images/founder.jpg");
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, bytes);
}
console.log("Decoded eagle assets + founder photo.");

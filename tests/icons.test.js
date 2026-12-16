// Tests für die Website-Icons. Ausführen mit `npm test`.
//
// Ein fehlendes oder falsch großes Icon fällt keinem Build auf: Die Seite sieht
// aus wie immer, nur Browser-Tab, Startbildschirm und Suchergebnis bleiben leer
// oder unscharf. Hier steht, was index.html und das Manifest versprechen.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const html = readFileSync("index.html", "utf8");
const manifest = JSON.parse(readFileSync("public/manifest.json", "utf8"));

const href = (muster) => html.match(muster)?.[1];
const datei = (pfad) => `public${pfad.replace("https://muhamedbeck.com", "")}`;
const pngMasse = (pfad) => {
  const b = readFileSync(pfad);
  return `${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`;
};

test("index.html bietet ICO und SVG an, beide liegen in public", () => {
  assert.equal(href(/<link rel="icon" href="([^"]+)" sizes="32x32"/), "/favicon.ico");
  assert.equal(href(/<link rel="icon" href="([^"]+)" type="image\/svg\+xml"/), "/favicon.svg");
  assert.ok(existsSync("public/favicon.svg"));
});

test("favicon.ico enthält 16, 32 und 48 Pixel", () => {
  const b = readFileSync("public/favicon.ico");
  const groessen = Array.from({ length: b.readUInt16LE(4) }, (_, i) => b[6 + i * 16]);
  assert.deepEqual(groessen, [16, 32, 48]);
});

test("das Apple-Icon misst 180 Pixel", () => {
  const pfad = href(/<link rel="apple-touch-icon" href="([^"]+)"/);
  assert.equal(pngMasse(datei(pfad)), "180x180");
});

test("das Manifest nennt die echte Größe jedes Icons", () => {
  for (const icon of manifest.icons) assert.equal(pngMasse(datei(icon.src)), icon.sizes);
});

test("das Logo der strukturierten Daten misst 512 Pixel", () => {
  assert.equal(pngMasse(datei(href(/"logo": "([^"]+)"/))), "512x512");
});

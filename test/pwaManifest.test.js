import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const manifestPath = new URL("../public/manifest.webmanifest", import.meta.url);
const indexPath = new URL("../index.html", import.meta.url);

function readManifest() {
  return JSON.parse(readFileSync(manifestPath, "utf8"));
}

test("web app manifest contains install metadata", () => {
  const manifest = readManifest();

  assert.equal(manifest.name, "PWA Tic Tac Toe");
  assert.equal(manifest.short_name, "Tic Tac Toe");
  assert.equal(manifest.start_url, "/");
  assert.equal(manifest.scope, "/");
  assert.equal(manifest.display, "standalone");
  assert.equal(manifest.theme_color, "#0f172a");
  assert.equal(manifest.background_color, "#f8fafc");
});

test("web app manifest includes required app icons", () => {
  const manifest = readManifest();

  assert.ok(Array.isArray(manifest.icons));
  assert.ok(manifest.icons.some((icon) => icon.sizes === "192x192" && icon.type === "image/svg+xml"));
  assert.ok(manifest.icons.some((icon) => icon.sizes === "512x512" && icon.type === "image/svg+xml"));
  assert.ok(manifest.icons.some((icon) => icon.purpose === "maskable"));

  for (const icon of manifest.icons) {
    const iconPath = new URL(`../public${icon.src}`, import.meta.url);
    assert.equal(existsSync(iconPath), true, `${icon.src} should exist`);
  }
});

test("html entry point links the manifest and theme metadata", () => {
  const html = readFileSync(indexPath, "utf8");

  assert.match(html, /<link rel="manifest" href="\/manifest\.webmanifest" \/>/);
  assert.match(html, /<meta name="theme-color" content="#0f172a" \/>/);
  assert.match(html, /<link rel="icon" href="\/icons\/icon-192\.svg" type="image\/svg\+xml" \/>/);
  assert.match(html, /<link rel="apple-touch-icon" href="\/icons\/icon-192\.svg" \/>/);
});

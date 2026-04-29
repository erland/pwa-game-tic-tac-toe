import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");

test("responsive styling prevents narrow-screen horizontal overflow", () => {
  assert.match(css, /min-width:\s*320px/);
  assert.match(css, /overflow-x:\s*hidden/);
  assert.match(css, /width:\s*min\(100%,\s*64rem\)/);
});

test("responsive styling keeps the board square and viewport-relative on mobile", () => {
  assert.match(css, /--board-size:\s*min\(100%,\s*92vw,\s*22rem\)/);
  assert.match(css, /aspect-ratio:\s*1\s*\/\s*1/);
  assert.match(css, /grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\)/);
});

test("responsive styling preserves mobile touch targets", () => {
  assert.match(css, /--touch-target:\s*44px/);
  assert.match(css, /min-width:\s*var\(--touch-target\)/);
  assert.match(css, /min-height:\s*var\(--touch-target\)/);
});

test("responsive styling accounts for compact and landscape screens", () => {
  assert.match(css, /@media\s*\(max-width:\s*359px\)/);
  assert.match(css, /@media\s*\(orientation:\s*landscape\)\s*and\s*\(max-height:\s*520px\)/);
});


test("desktop styling uses a balanced two-column game card layout", () => {
  assert.match(css, /@media\s*\(min-width:\s*900px\)/);
  assert.match(css, /width:\s*min\(100%,\s*72rem\)/);
  assert.match(css, /grid-template-columns:\s*minmax\(20rem,\s*var\(--board-size\)\)\s*minmax\(16rem,\s*1fr\)/);
  assert.match(css, /grid-template-areas:\s*"board header"\s*"board score"\s*"board controls"/s);
});

test("desktop styling constrains board and support panel sizing", () => {
  assert.match(css, /--board-size:\s*min\(42vw,\s*28rem\)/);
  assert.match(css, /\.game-board\s*\{[^}]*width:\s*min\(100%,\s*var\(--board-size\)\)/s);
  assert.match(css, /\.score-panel,\s*\n\s*\.game-controls\s*\{[^}]*max-width:\s*24rem/s);
});

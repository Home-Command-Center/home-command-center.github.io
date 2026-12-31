import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (file) => readFileSync(new URL(file, root), "utf8");
const html = read("index.html"),
  css = read("styles.css"),
  looks = [...html.matchAll(/name="look" value="([^"]+)"/g)].map((m) => m[1]);

test("every local file the page uses exists", () => {
  const files = [
    ...[...html.matchAll(/(?:src|href)="([^"#:]+)"/g)].map((m) => m[1]),
    ...[...css.matchAll(/url\(([^)]+)\)/g)].map((m) => m[1]),
    ...looks.map((look) => `images/board-${look}.webp`),
    "images/social-preview.png",
  ].filter((file) => file !== "/");
  assert.ok(files.length > 15);
  for (const file of files) assert.ok(existsSync(new URL(file, root)), file);
});

test("in-page links lead somewhere", () => {
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g))
    assert.ok(html.includes(`id="${id}"`), id);
});

test("nothing is loaded from another site", () => {
  assert.doesNotMatch(html, /\ssrc="(?:https?:)?\/\//);
  assert.doesNotMatch(html, /<link rel="(?:stylesheet|preload|icon)"[^>]*https?:/);
  assert.doesNotMatch(css, /url\(["']?https?:|@import/);
});

test("text is readable in all six looks", () => {
  const light = (hex) => {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const x = parseInt(hex.slice(i, i + 2), 16) / 255;
      return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a, b) => {
    const [low, high] = [light(a), light(b)].sort((x, y) => x - y);
    return (high + 0.05) / (low + 0.05);
  };
  assert.equal(looks.length, 6);
  for (const look of looks) {
    const block = css.split(`[data-look="${look}"] {`)[1].split("}")[0];
    const v = Object.fromEntries(
      [...block.matchAll(/--([\w-]+): (#[0-9a-f]{6});/g)].map((m) => [m[1], m[2]]),
    );
    for (const [text, back] of [
      ["ink", "bg"], ["ink", "soft"], ["ink", "surface"], ["muted", "bg"],
      ["link", "bg"], ["link", "soft"], ["on-wall", "wall"], ["on-button", "button"],
    ])
      assert.ok(contrast(v[text], v[back]) >= 4.5, `${look}: ${text} on ${back}`);
  }
});

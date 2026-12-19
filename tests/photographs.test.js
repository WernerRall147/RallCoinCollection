const assert = require("node:assert/strict");
const { readFileSync, readdirSync } = require("node:fs");
const { join } = require("node:path");
const test = require("node:test");
const { runInNewContext } = require("node:vm");

const docs = join(__dirname, "..", "docs");
const read = file => readFileSync(join(docs, file), "utf8");
const photos = runInNewContext(`${read("photographs.js")}; photographs`);

test("public photos have unambiguous bookmarks, a matching cover and no unlisted files", () => {
  const ids = photos.map(plate => plate.id);
  assert.equal(new Set(ids).size, ids.length);
  const cover = read("index.html").match(/id="feature-image" src="([^"]+)"/);
  assert.equal(cover?.[1], `./photos/${photos[0].id}.webp`);

  const expected = new Set();
  const fields = new Set(["id", "back", "title", "country", "kind", "motif", "note", "credit", "views", "reduced"]);
  for (const plate of photos) {
    for (const field of Object.keys(plate)) assert.ok(fields.has(field), `Unexpected public field: ${field}`);
    for (const id of [plate.id, plate.back].filter(Boolean)) {
      assert.match(id, /^[a-z][a-z0-9-]+$/);
      expected.add(join("photos", `${id}.webp`));
    }
    if (plate.reduced) {
      assert.ok(plate.credit);
      assert.equal(plate.back, undefined);
    }
  }
  const published = readdirSync(docs, { recursive: true }).filter(file => /\.(webp|jpe?g|png|gif|heic|pdf)$/i.test(file));
  assert.deepEqual(new Set(published), expected, "Even unlinked assets in docs are served by Pages");
});

test("published photos contain only image and alpha chunks, not embedded metadata", () => {
  for (const file of readdirSync(join(docs, "photos"), { withFileTypes: true })) {
    assert.ok(file.isFile(), file.name);
    const bytes = readFileSync(join(docs, "photos", file.name));
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP", file.name);
    assert.equal(bytes.readUInt32LE(4) + 8, bytes.length, file.name);
    let offset = 12;
    while (offset < bytes.length) {
      const chunk = bytes.toString("ascii", offset, offset + 4);
      assert.ok(["VP8 ", "VP8L", "VP8X", "ALPH"].includes(chunk), `${file.name}: ${chunk}`);
      const length = bytes.readUInt32LE(offset + 4);
      offset += 8 + length + length % 2;
    }
    assert.equal(offset, bytes.length, file.name);
  }
});

test("missing PDF designs are represented without exposing South African coins or stock records", () => {
  const byId = new Map(photos.map(plate => [plate.id, plate]));
  for (const id of ["royal-wedding", "one-pound", "twenty-pence", "ten-pence", "two-pence",
    "five-francs", "five-rappen", "half-franc", "fifty-kopiyok", "marco-polo", "montessori",
    "bellini", "volta", "hryvnia-1995", "maimonides"]) {
    assert.ok(byId.has(id), id);
  }
  assert.equal(byId.get("maimonides").reduced, true);
  assert.equal(byId.get("maimonides").credit, "© Bank of Israel · Reduced, one-sided view");
  assert.ok(!photos.some(plate => plate.country === "South Africa"));
  assert.ok(!photos.some(plate => /\b[SCN]-\d{6}\b|serial|storage|hammer|ZAR|sold/i.test(plate.note)));
});

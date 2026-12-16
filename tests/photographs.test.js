const assert = require("node:assert/strict");
const { readFileSync, readdirSync } = require("node:fs");
const { join } = require("node:path");
const test = require("node:test");
const { runInNewContext } = require("node:vm");

const docs = join(__dirname, "..", "docs");
const read = file => readFileSync(join(docs, file), "utf8");
const photos = runInNewContext(`${read("photographs.js")}; photographs`);
const illustrations = runInNewContext(`${read("studies.js")}; studies`);

test("public photos have unambiguous bookmarks, a matching cover and no unlisted files", () => {
  const ids = [...photos, ...illustrations].map(plate => plate.id);
  assert.equal(new Set(ids).size, ids.length);
  const cover = read("index.html").match(/id="feature-image" src="([^"]+)"/);
  assert.equal(cover?.[1], `./photos/${photos[0].id}.webp`);

  const expected = new Set();
  const fields = new Set(["id", "back", "title", "country", "kind", "motif", "note", "credit", "views", "reduced"]);
  for (const plate of photos) {
    for (const field of Object.keys(plate)) assert.ok(fields.has(field), `Unexpected public field: ${field}`);
    for (const id of [plate.id, plate.back].filter(Boolean)) {
      assert.match(id, /^[a-z][a-z0-9-]+$/);
      expected.add(`${id}.webp`);
    }
    if (plate.reduced) {
      assert.ok(plate.credit);
      assert.equal(plate.back, undefined);
    }
  }
  assert.deepEqual(new Set(readdirSync(join(docs, "photos"))), expected);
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

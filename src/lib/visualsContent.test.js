import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { UNIT_VISUALS } from "../content/visuals.js";
import { UNITS } from "../content/units.js";

const publicDir = fileURLToPath(new URL("../../public", import.meta.url));
const images = (value) => (typeof value === "string" ? (value.startsWith("/media/") ? [value] : []) : Object.values(value || {}).flatMap(images));

test("every picture file exists and is small", () => {
  const all = images(UNIT_VISUALS);
  assert.ok(all.length > 180, `found ${all.length}`);
  for (const src of new Set(all)) {
    const size = fs.statSync(publicDir + src).size;
    assert.ok(size > 1000 && size < 80_000, `${src}: ${size} bytes`);
  }
});

test("picture practice belongs to real lessons, and every answer is one of its options", () => {
  for (const [unit, lessons] of Object.entries(UNIT_VISUALS)) {
    const ids = UNITS.find((u) => u.number === Number(unit)).lessons.map((lesson) => lesson.id);
    for (const [id, visual] of Object.entries(lessons)) {
      assert.ok(ids.includes(id), `${unit} ${id}`);
      for (const sentence of visual.challenge?.sentences || []) {
        assert.ok(sentence.options.includes(sentence.answer), sentence.text);
        assert.ok(sentence.text.includes("___"), sentence.text);
      }
      const words = (visual.words || []).map((word) => word.word);
      for (const picture of visual.challenge?.pictures || []) assert.ok(words.includes(picture), picture);
    }
  }
  assert.equal(UNIT_VISUALS[1].l01.alphabet.length, 26);
  assert.equal(UNIT_VISUALS[1].l05.numbers.length, 101);
  for (const unit of ["2", "3", "4", "5"]) assert.equal(Object.keys(UNIT_VISUALS[unit]).length, 8);
});

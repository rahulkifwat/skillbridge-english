import test from "node:test";
import assert from "node:assert/strict";
import { UNITS } from "../content/units.js";
import { UNIT_VIDEOS } from "../content/unitVideos.js";
import { currentLessonHref } from "./courseApi.js";

test("every unit has 8 complete lessons and a capstone", () => {
  assert.deepEqual(UNITS.map((unit) => unit.number), [1, 2, 3, 4, 5]);
  for (const unit of UNITS) {
    assert.equal(unit.lessons.length, 8);
    for (const lesson of unit.lessons) {
      assert.deepEqual([lesson.teachers, lesson.models, lesson.drills, lesson.items].map((list) => list.length), [4, 12, 15, 10], `${unit.number} ${lesson.id}`);
      assert.ok(lesson.goal.es && lesson.goal.en);
    }
    assert.deepEqual(unit.capstone.turns.map((turn) => turn.turn), unit.capstone.turns.map((_, i) => i + 1));
    assert.equal(unit.capstone.turns.length, { 1: 8, 2: 8, 3: 10, 4: 5, 5: 8 }[unit.number]);
  }
});

test("no answer key is sent to the browser", () => {
  for (const unit of UNITS) {
    for (const lesson of unit.lessons) {
      for (const drill of lesson.drills) {
        // Typed answers are a prompt; multiple choice gives the text and both options, never which one is right.
        if (typeof drill !== "string") assert.deepEqual(Object.keys(drill), ["text", "options"]);
      }
      for (const item of lesson.items) assert.deepEqual(Object.keys(item), ["kind", "text"]);
    }
    for (const turn of unit.capstone.turns) assert.deepEqual(Object.keys(turn).filter((key) => key !== "hint"), ["turn", "prompt"]);
  }
});

test("each unit has its 10 video slots", () => {
  const ids = UNITS.flatMap((unit) => [unit.introVideoSlot, ...unit.lessons.map((lesson) => lesson.videoSlot), unit.capstoneVideoSlot]);
  assert.deepEqual(Object.keys(UNIT_VIDEOS), ids);
  // Unit 5's PDF names its simulation slot U5_CAP_VID.
  assert.deepEqual(ids, [1, 2, 3, 4, 5].flatMap((u) => [`U${u}_INTRO_20S`, ...[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `U${u}_L0${n}_VID`), u === 5 ? "U5_CAP_VID" : `U${u}_CAPSTONE_VID`]));
});

test("no production notes reach the student", () => {
  assert.doesNotMatch(JSON.stringify(UNITS), /Uso docente|No locutar|Revelar|Clave|VIDEO SLOT|Audio cue|teacher page|\[\d+ s\]/);
});

test("the current lesson moves through the lessons, the capstone and the next unit", () => {
  const unit = (number, done, passed = false, unlocked = true) => ({
    unit: number,
    unlocked,
    passed,
    lessons: UNITS[0].lessons.map((lesson, i) => ({ id: lesson.id, unlocked: unlocked && i <= done, passed: i < done })),
  });
  const href = (...units) => currentLessonHref({ units });
  assert.equal(href(unit(1, 2), unit(2, 0, false, false)), "/mi-espacio/unidad-1/l03");
  assert.equal(href(unit(1, 8), unit(2, 0, false, false)), "/mi-espacio/unidad-1/capstone");
  assert.equal(href(unit(1, 8, true), unit(2, 0)), "/mi-espacio/unidad-2/l01");
  assert.equal(href(unit(1, 8, true), unit(2, 8, true)), "/mi-espacio/unidad-2");
});

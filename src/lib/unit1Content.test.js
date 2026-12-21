import test from "node:test";
import assert from "node:assert/strict";
import { UNIT1 } from "../content/unit1.js";
import { UNIT1_VIDEOS } from "../content/unit1Videos.js";
import { currentLessonHref } from "./courseApi.js";

test("Unit 1 has 8 complete lessons and an 8-turn capstone", () => {
  assert.equal(UNIT1.lessons.length, 8);
  for (const lesson of UNIT1.lessons) {
    assert.deepEqual([lesson.teachers, lesson.models, lesson.drills, lesson.items].map((list) => list.length), [4, 12, 15, 10], lesson.id);
  }
  assert.equal(UNIT1.capstone.turns.length, 8);
});

test("no answer key is sent to the browser", () => {
  for (const lesson of UNIT1.lessons) {
    for (const prompt of [...lesson.drills, ...lesson.items]) assert.equal(typeof prompt, "string");
  }
  for (const turn of UNIT1.capstone.turns) assert.deepEqual(Object.keys(turn), ["turn", "prompt"]);
});

test("the 10 video slots match the package", () => {
  const ids = [UNIT1.introVideoSlot, ...UNIT1.lessons.map((lesson) => lesson.videoSlot), UNIT1.capstoneVideoSlot];
  assert.deepEqual(Object.keys(UNIT1_VIDEOS), ids);
  assert.deepEqual(ids, ["U1_INTRO_20S", ...[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `U1_L0${n}_VID`), "U1_CAPSTONE_VID"]);
});

test("the current lesson is the first open one not passed, then the capstone, then the unit", () => {
  const lessons = (passed) => UNIT1.lessons.map((lesson, i) => ({ id: lesson.id, unlocked: i <= passed, passed: i < passed }));
  assert.equal(currentLessonHref({ lessons: lessons(2), capstone: { passed: false } }), "/mi-espacio/unidad-1/l03");
  assert.equal(currentLessonHref({ lessons: lessons(8), capstone: { passed: false } }), "/mi-espacio/unidad-1/capstone");
  assert.equal(currentLessonHref({ lessons: lessons(8), capstone: { passed: true } }), "/mi-espacio/unidad-1");
});

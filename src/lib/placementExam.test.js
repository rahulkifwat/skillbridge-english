import { test } from "node:test";
import assert from "node:assert/strict";
import {
  AUTO_MAX,
  MCQ_SECTIONS,
  countWords,
  rubricScore,
  scoreAuto,
  scoreSection,
  startingUnit,
  wordStatus,
  SECTION_01,
  SECTION_03,
} from "./placementExam.js";

// Answer key as letters, built from the content so the test checks the scoring, not a copy of the data.
function keyAnswers() {
  const answers = {};
  for (const section of MCQ_SECTIONS) for (const q of section.items) answers[q.n] = q.key;
  return answers;
}

test("the four auto-graded sections total 40 points", () => {
  assert.equal(AUTO_MAX, 40);
  assert.deepEqual(scoreAuto(keyAnswers()), { points: 40, max: 40 });
});

test("sections have the items and point values from the spec", () => {
  assert.equal(SECTION_01.items.length, 10);
  assert.equal(SECTION_01.pointsEach, 1);
  assert.equal(SECTION_03.items.length, 5);
  assert.equal(SECTION_03.pointsEach, 2);
});

test("a blank or wrong answer scores zero for that item", () => {
  const answers = keyAnswers();
  delete answers[1];
  answers[2] = "C";
  const result = scoreSection(SECTION_01, answers);
  assert.equal(result.correct, 8);
  assert.equal(result.points, 8);
});

test("reading and listening items are worth two points each", () => {
  const answers = keyAnswers();
  answers[21] = "A";
  const result = scoreSection(SECTION_03, answers);
  assert.equal(result.points, 8);
});

test("rubric: five criteria 0–3, summed, doubled to /30", () => {
  assert.equal(rubricScore([3, 3, 3, 3, 3]), 30);
  assert.equal(rubricScore([0, 0, 0, 0, 0]), 0);
  assert.equal(rubricScore([2, 2, 2, 2, 2]), 20);
});

test("rubric rejects out-of-range or missing ratings", () => {
  assert.throws(() => rubricScore([4, 0, 0, 0, 0]), RangeError);
  assert.throws(() => rubricScore([1, 1, 1, 1]), RangeError);
  assert.throws(() => rubricScore([1.5, 1, 1, 1, 1]), RangeError);
});

test("starting unit bands match the spec thresholds", () => {
  assert.equal(startingUnit(0).unit, 1);
  assert.equal(startingUnit(24).unit, 1);
  assert.equal(startingUnit(25).unit, 8);
  assert.equal(startingUnit(44).unit, 8);
  assert.equal(startingUnit(45).unit, 14);
  assert.equal(startingUnit(65).unit, 19);
  assert.equal(startingUnit(84).unit, 19);
  assert.equal(startingUnit(85).unit, 23);
  assert.equal(startingUnit(100).unit, 23);
  assert.equal(startingUnit(101), null);
});

test("word counts and live status never block, they only report", () => {
  assert.equal(countWords("  Hello   there my friend  "), 4);
  assert.equal(countWords(""), 0);
  const taskA = { min: 25, max: 40 };
  assert.equal(wordStatus("", taskA), "empty");
  assert.equal(wordStatus("one two three", taskA), "short");
  assert.equal(wordStatus("w ".repeat(30), taskA), "ok");
  assert.equal(wordStatus("w ".repeat(41), taskA), "long");
});

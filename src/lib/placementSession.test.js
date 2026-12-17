import { test } from "node:test";
import assert from "node:assert/strict";
import { sanitizeSession } from "./placementSession.js";

const UUID = "3f1c2b7e-9a4d-4c8e-8b2a-1d2e3f4a5b6c";
const TOKEN = "a".repeat(43);

test("only whitelisted fields survive: no answer keys, scores or review data", () => {
  const clean = sanitizeSession({
    version: 1,
    step: "s6",
    intake: { name: "Ana", email: "ana@example.test", score: 99 },
    answers: { 1: "B", 2: "Z", 3: "C", key: "A" },
    notes: "hello",
    writing: { A: "text", B: "more", total: 100 },
    attempt: { id: UUID, token: TOKEN, autoPoints: 40 },
    autoPoints: 40,
    review: { comments: "private" },
    result: { total: 100 },
    answerKeys: { 1: "B" },
  });
  const text = JSON.stringify(clean);
  for (const forbidden of ["autoPoints", "score", "review", "result", "total", "answerKeys", "private"]) {
    assert.ok(!text.includes(forbidden), `must not store ${forbidden}`);
  }
  assert.deepEqual(clean.answers, { 1: "B", 3: "C" }, "only valid item numbers and letters A–C");
  assert.deepEqual(clean.attempt, { id: UUID, token: TOKEN });
});

test("an unknown step is dropped, so a tampered value cannot skip the exam", () => {
  assert.equal(sanitizeSession({ step: "done" }).step, undefined);
  assert.equal(sanitizeSession({ step: "s9" }).step, undefined);
  assert.equal(sanitizeSession({ step: "s3" }).step, "s3");
});

test("an attempt needs a UUID id and a token of plausible length", () => {
  assert.equal(sanitizeSession({ attempt: { id: "not-a-uuid", token: TOKEN } }).attempt, undefined);
  assert.equal(sanitizeSession({ attempt: { id: UUID, token: "short" } }).attempt, undefined);
  assert.equal(sanitizeSession({ attempt: { id: UUID, token: "x".repeat(300) } }).attempt, undefined);
});

test("long inputs are capped and non-objects are rejected", () => {
  assert.equal(sanitizeSession(null), null);
  assert.equal(sanitizeSession("text"), null);
  const capped = sanitizeSession({ notes: "n".repeat(9000), writing: { A: "w".repeat(9000) } });
  assert.equal(capped.notes.length, 5000);
  assert.equal(capped.writing.A.length, 5000);
});

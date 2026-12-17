import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { createAttempt, uploadRecording, finalizeAttempt, PlacementApiError } from "./placementApi.js";

const realFetch = globalThis.fetch;
const realEnv = process.env.NEXT_PUBLIC_API_URL;

beforeEach(() => {
  process.env.NEXT_PUBLIC_API_URL = "/api";
});

afterEach(() => {
  globalThis.fetch = realFetch;
  process.env.NEXT_PUBLIC_API_URL = realEnv;
});

function stubFetch(status, json, calls) {
  globalThis.fetch = async (url, init) => {
    calls.push({ url, init });
    return new Response(JSON.stringify(json), { status, headers: { "Content-Type": "application/json" } });
  };
}

test("creating an attempt posts the answers and returns the id and token", async () => {
  const calls = [];
  stubFetch(201, { success: true, data: { id: "abc", token: "tok", status: "started" } }, calls);
  const data = await createAttempt({ answers: {}, name: "Ana", email: "ana@example.test" });
  assert.equal(data.token, "tok");
  assert.equal(calls[0].url, "/api/placement/submissions");
  assert.equal(calls[0].init.method, "POST");
  assert.equal(JSON.parse(calls[0].init.body).name, "Ana");
});

test("an audio upload sends the bytes with the token and the base MIME type", async () => {
  const calls = [];
  stubFetch(201, { success: true, data: { part: "A", turn: 1 } }, calls);
  const blob = new Blob([new Uint8Array([0x1a, 0x45, 0xdf, 0xa3])], { type: "audio/webm;codecs=opus" });
  await uploadRecording({ id: "abc", token: "tok", part: "A", turn: 1, blob, fileName: "A1.webm" });
  assert.equal(calls[0].url, "/api/placement/submissions/abc/audio/A/1");
  assert.equal(calls[0].init.headers["Content-Type"], "audio/webm");
  assert.equal(calls[0].init.headers["X-Placement-Token"], "tok");
  assert.equal(calls[0].init.body, blob);
});

test("a failed upload throws with the HTTP status so the learner can retry", async () => {
  const calls = [];
  stubFetch(503, { success: false, message: "Storage unavailable" }, calls);
  await assert.rejects(
    () => uploadRecording({ id: "abc", token: "tok", part: "A", turn: 1, blob: new Blob([new Uint8Array(4)], { type: "audio/webm" }) }),
    (error) => error instanceof PlacementApiError && error.status === 503
  );
});

test("a finalize that is missing recordings exposes the missing list", async () => {
  const calls = [];
  stubFetch(409, { success: false, missing: [{ part: "B", turn: 2 }] }, calls);
  await assert.rejects(
    () => finalizeAttempt("abc", "tok", []),
    (error) => error.status === 409 && error.missing.length === 1
  );
});

test("without an API address nothing is sent", async () => {
  delete process.env.NEXT_PUBLIC_API_URL;
  const calls = [];
  stubFetch(201, {}, calls);
  await assert.rejects(() => createAttempt({}), (error) => error.name === "NotConnectedError");
  assert.equal(calls.length, 0);
});

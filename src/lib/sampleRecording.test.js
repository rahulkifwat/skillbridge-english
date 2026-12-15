import test from "node:test";
import assert from "node:assert/strict";
import { recordingErrorKey, RECORDING_ERRORS } from "./sampleRecording.js";

test("microphone permission errors are reported as denied", () => {
  assert.equal(recordingErrorKey({ name: "NotAllowedError" }), "denied");
  assert.equal(recordingErrorKey({ name: "SecurityError" }), "denied");
});

test("a missing microphone is reported as not found", () => {
  assert.equal(recordingErrorKey({ name: "NotFoundError" }), "notFound");
  assert.equal(recordingErrorKey({ name: "OverconstrainedError" }), "notFound");
});

test("a browser without recording support is reported as unsupported", () => {
  assert.equal(recordingErrorKey({ name: "NotSupportedError" }), "unsupported");
});

test("any other failure gets the generic message", () => {
  assert.equal(recordingErrorKey({ name: "AbortError" }), "failed");
  assert.equal(recordingErrorKey(undefined), "failed");
  assert.match(RECORDING_ERRORS.unsupported, /navegador/);
});

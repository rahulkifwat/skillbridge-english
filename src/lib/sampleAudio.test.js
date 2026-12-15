import test from "node:test";
import assert from "node:assert/strict";
import { playSequence, playWords, playTwice, playClip, isSpeechAvailable } from "./sampleAudio.js";

// Fake timers: schedule() records the callback; tick() runs the next pending one.
function fakeClock() {
  const pending = [];
  return {
    schedule: (fn, ms) => {
      const entry = { fn, ms, cleared: false };
      pending.push(entry);
      return entry;
    },
    clear: (entry) => {
      if (entry) entry.cleared = true;
    },
    tick() {
      const next = pending.find((entry) => !entry.cleared && !entry.ran);
      if (!next) return false;
      next.ran = true;
      next.fn();
      return true;
    },
    pending,
  };
}

function fakeSpeech() {
  const spoken = [];
  const cancelled = { count: 0 };
  class Utterance {
    constructor(text) {
      this.text = text;
    }
  }
  const synth = {
    cancel: () => {
      cancelled.count += 1;
    },
    speak: (utterance) => spoken.push(utterance.text),
  };
  return { spoken, cancelled, synth, Utterance };
}

test("a sequence speaks each step after the previous pause", () => {
  const clock = fakeClock();
  const spoken = [];
  playSequence(
    [
      { text: "apple", pauseMs: 2000 },
      { text: "apple", pauseMs: 2000 },
    ],
    { speak: (text) => spoken.push(text), schedule: clock.schedule, clear: clock.clear }
  );
  assert.deepEqual(spoken, ["apple"]);
  assert.equal(clock.pending[0].ms, 2000);
  clock.tick();
  assert.deepEqual(spoken, ["apple", "apple"]);
  clock.tick();
  assert.deepEqual(spoken, ["apple", "apple"], "no extra speech after the last step");
});

test("stopping a sequence cancels the pending step", () => {
  const clock = fakeClock();
  const spoken = [];
  const stop = playSequence([{ text: "a", pauseMs: 100 }, { text: "b", pauseMs: 100 }], {
    speak: (text) => spoken.push(text),
    schedule: clock.schedule,
    clear: clock.clear,
  });
  stop();
  clock.tick();
  assert.deepEqual(spoken, ["a"]);
});

test("a sequence ends early when speech is unavailable", () => {
  let done = false;
  playSequence([{ text: "a", pauseMs: 0 }], { speak: () => false, schedule: () => null, onDone: () => (done = true) });
  assert.equal(done, true);
});

test("playWords speaks the list in order with the pause between words only", () => {
  const clock = fakeClock();
  const speech = fakeSpeech();
  const result = playWords("no-file", ["Yes", "Yellow"], 1000, {
    ...speech,
    clipFiles: {},
    schedule: clock.schedule,
    clear: clock.clear,
  });
  assert.equal(result.source, "speech");
  assert.deepEqual(speech.spoken, ["Yes"]);
  clock.tick();
  assert.deepEqual(speech.spoken, ["Yes", "Yellow"]);
  assert.equal(clock.pending[0].ms, 1000);
  clock.tick();
  assert.equal(clock.pending[1].ms, 0, "the last word is followed by no real pause");
});

test("playTwice repeats the same word with a pause", () => {
  const clock = fakeClock();
  const speech = fakeSpeech();
  playTwice("dictation-1", "Ticket", 2000, { ...speech, clipFiles: {}, schedule: clock.schedule, clear: clock.clear });
  clock.tick();
  assert.deepEqual(speech.spoken, ["Ticket", "Ticket"]);
  assert.equal(clock.pending[0].ms, 2000);
});

test("a registered clip file plays instead of speech", () => {
  const speech = fakeSpeech();
  const played = [];
  const result = playClip("master-track", "", {
    ...speech,
    clipFiles: { "master-track": "/media/sample/master.mp3" },
    createAudio: (src) => ({ play: () => played.push(src), pause: () => {} }),
  });
  assert.equal(result.source, "file");
  assert.deepEqual(played, ["/media/sample/master.mp3"]);
  assert.deepEqual(speech.spoken, [], "no speech when a file exists");
});

test("without speech support the result is unsupported, not a crash", () => {
  const result = playTwice("x", "Ticket", 2000, { synth: undefined, Utterance: undefined, clipFiles: {} });
  assert.equal(result.source, "unsupported");
  assert.equal(isSpeechAvailable({ synth: undefined, Utterance: undefined }), false);
});

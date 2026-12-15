import test from "node:test";
import assert from "node:assert/strict";
import {
  MODULES,
  TOTAL_MINUTES,
  VOWEL_WORDS,
  TRAP_GROUPS,
  VOCAB_CARDS,
  RECORD_ROWS,
  buildMasterSequence,
  PAUSE_BETWEEN_WORDS_MS,
  DICTATION_ITEMS,
  SOUND_ROUNDS,
  checkDictationItem,
  checkSoundRound,
  scoreDictation,
  sameText,
} from "./sampleWorkbook.js";

// The spec's answer key, item by item (Activity 01 table).
const KEY = [
  { vowel: "I", word: "TICKET" },
  { vowel: "A", word: "GRAPE" },
  { vowel: "U", word: "BUS" },
  { vowel: "E", word: "PEN" },
  { vowel: "O", word: "OPEN" },
];

test("the printed gaps rebuild the answer key words", () => {
  DICTATION_ITEMS.forEach((item, i) => {
    const rebuilt = item.before + item.vowel + item.after;
    assert.equal(rebuilt, KEY[i].word, `item ${item.n}`);
  });
});

test("answers are case-insensitive and ignore surrounding spaces", () => {
  assert.equal(sameText(" i ", "I"), true);
  assert.equal(sameText("ticket", "TICKET"), true);
  assert.equal(sameText("TiCkEt", "TICKET"), true);
  assert.equal(sameText("TICKETS", "TICKET"), false);
  assert.equal(sameText(undefined, "TICKET"), false);
});

test("an item needs both the vowel and the full word", () => {
  const item = DICTATION_ITEMS[0];
  assert.deepEqual(checkDictationItem(item, { vowel: "i", word: "ticket" }), { vowelOk: true, wordOk: true, ok: true });
  assert.equal(checkDictationItem(item, { vowel: "I", word: "" }).ok, false);
  assert.equal(checkDictationItem(item, { vowel: "E", word: "TICKET" }).vowelOk, false);
});

test("score counts items with both answers correct", () => {
  const answers = KEY.map((k, i) => (i < 3 ? { vowel: k.vowel.toLowerCase(), word: k.word } : { vowel: "X", word: "" }));
  assert.deepEqual(scoreDictation(DICTATION_ITEMS, answers), { correct: 3, total: 5 });
  assert.deepEqual(scoreDictation(DICTATION_ITEMS, []), { correct: 0, total: 5 });
});

test("sound rounds accept only the spec's correct option", () => {
  assert.equal(checkSoundRound(SOUND_ROUNDS[0], "name"), true);
  assert.equal(checkSoundRound(SOUND_ROUNDS[0], "map"), false);
  assert.equal(checkSoundRound(SOUND_ROUNDS[1], "kite"), true);
  assert.equal(checkSoundRound(SOUND_ROUNDS[1], "kit"), false);
});

test("the four modules total about 21 minutes, as the full spec says", () => {
  assert.equal(MODULES.length, 4);
  assert.deepEqual(MODULES.map((m) => m.minutes), [4, 4, 5, 8]);
  assert.equal(TOTAL_MINUTES, 21);
});

test("the master track says each vowel word twice, with a 2-second pause", () => {
  assert.equal(VOWEL_WORDS.length, 10);
  const steps = buildMasterSequence();
  assert.equal(steps.length, 10 * 2 + 6 * 2, "10 vowel words and 6 trap words, each twice");
  assert.equal(steps[0].text, "apple");
  assert.equal(steps[1].text, "apple");
  assert.ok(steps.every((step) => step.pauseMs === PAUSE_BETWEEN_WORDS_MS));
});

test("exactly the three trap groups in the full spec, with the wrong forms", () => {
  assert.equal(TRAP_GROUPS.length, 3);
  const words = TRAP_GROUPS.flatMap((group) => group.words.map((w) => w.word));
  assert.deepEqual(words, ["hot", "stop", "sport", "Spanish", "yes", "yellow"]);
  assert.equal(TRAP_GROUPS[0].words[0].wrong, "hoat");
  assert.equal(TRAP_GROUPS[1].words[0].wrong, "e-sport");
  assert.equal(TRAP_GROUPS[2].words[0].wrong, "jes");
});

test("the eight vocabulary cards keep the spec's phonetic notes and no translations", () => {
  assert.equal(VOCAB_CARDS.length, 8);
  assert.equal(VOCAB_CARDS[0].note, "Vocal a corta abierta (/æ/)");
  assert.equal(VOCAB_CARDS[4].note, "Vocal i larga (/aɪ/) + apple (/æ/)");
  assert.equal(VOCAB_CARDS[5].note, "Vocal o abierta como \"a\" (/hɑt/, nunca \"hoat\")");
  assert.deepEqual(VOCAB_CARDS[7].say, ["Yes", "Yellow"]);
  for (const card of VOCAB_CARDS) assert.ok(!/traducción|translation/i.test(card.note));
});

test("recording covers the five vowel pairs and the sport / yes / yellow row", () => {
  assert.equal(RECORD_ROWS.length, 6);
  assert.deepEqual(RECORD_ROWS.slice(0, 5).map((row) => row.label), ["A", "E", "I", "O", "U"]);
  assert.equal(RECORD_ROWS[5].first, "sport / yes / yellow");
});

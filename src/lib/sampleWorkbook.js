// Free sample lesson "Una letra, dos sonidos": workbook content and checking logic.
//
// Source of truth (decided with the client):
// - Structure and lesson content: SkillBridge_Sample_Lesson_Full_Spec.pdf (four modules, about 21 minutes).
// - Interactive behaviour of activities 01–03: SkillBridge_Sample_Lesson_Interactive_Spec.pdf.
// All student-facing text is Spanish, as the spec requires. Phonetic notes are kept as written.

export const SAMPLE_TITLE = "Una letra, dos sonidos";

// Module durations from the full spec. Total is about 21 minutes.
export const MODULES = [
  { id: "modulo-01", n: 1, minutes: 4 },
  { id: "modulo-02", n: 2, minutes: 4 },
  { id: "modulo-03", n: 3, minutes: 5 },
  { id: "modulo-04", n: 4, minutes: 8 },
];
export const TOTAL_MINUTES = MODULES.reduce((sum, module) => sum + module.minutes, 0);

// Module 01: voice-only listening. Each word is said twice with a 2-second pause between words.
export const VOWEL_WORDS = ["apple", "grape", "pen", "tree", "ticket", "time", "hot", "open", "bus", "unit"];

// The three trap groups the full spec lists. The spec says "4 trampas" but lists only three, so there are three.
export const TRAP_GROUPS = [
  {
    n: 1,
    title: "O abierta (/ɑ/)",
    words: [
      { word: "hot", wrong: "hoat" },
      { word: "stop", wrong: null },
    ],
  },
  {
    n: 2,
    title: "S inicial sin \"E\"",
    words: [
      { word: "sport", wrong: "e-sport" },
      { word: "Spanish", wrong: "eSpanish" },
    ],
  },
  {
    n: 3,
    title: "Y suave (/j/)",
    words: [
      { word: "yes", wrong: "jes" },
      { word: "yellow", wrong: "jellow" },
    ],
  },
];

export const PAUSE_BETWEEN_WORDS_MS = 2000;

// Module 02: eight vocabulary cards. The spec asks for no literal translation.
export const VOCAB_CARDS = [
  { id: "apple", word: "Apple", say: ["Apple"], note: "Vocal a corta abierta (/æ/)", image: "apple" },
  { id: "grapes", word: "Grapes", say: ["Grapes"], note: "Vocal a larga (/eɪ/, nombre de la letra A)", image: "grapes" },
  { id: "potato", word: "Potato", say: ["Potato"], note: "Acento en la segunda sílaba (po-TA-to)", image: "potato" },
  { id: "plantain", word: "Plantain", say: ["Plantain"], note: "Termina en sonido suave (/ˈplæntɪn/)", image: "plantain" },
  { id: "pineapple", word: "Pineapple", say: ["Pineapple"], note: "Vocal i larga (/aɪ/) + apple (/æ/)", image: "pineapple" },
  { id: "hot", word: "Hot", say: ["Hot"], note: "Vocal o abierta como \"a\" (/hɑt/, nunca \"hoat\")", image: "hot" },
  { id: "sport", word: "Sport", say: ["Sport"], note: "Empieza directo en S (/spɔːrt/, sin \"e\" inicial)", image: "sport" },
  { id: "yes-yellow", word: "Yes / Yellow", say: ["Yes", "Yellow"], note: "Y suave (/j/, nunca sonido fuerte de \"ll/j\")", image: "yes-yellow" },
];

// Module 03 (formerly Activity 01): five voice-only dictation items.
// `before` and `after` are the printed letters around the gap.
export const DICTATION_ITEMS = [
  { n: 1, clip: "Ticket", before: "T", after: "CKET", vowel: "I", word: "TICKET" },
  { n: 2, clip: "Grape", before: "GR", after: "PE", vowel: "A", word: "GRAPE" },
  { n: 3, clip: "Bus", before: "B", after: "S", vowel: "U", word: "BUS" },
  { n: 4, clip: "Pen", before: "P", after: "N", vowel: "E", word: "PEN" },
  { n: 5, clip: "Open", before: "", after: "PEN", vowel: "O", word: "OPEN" },
];

// Module 04 part A: two sound-matching rounds. `correct` is the option value that matches.
export const SOUND_ROUNDS = [
  {
    n: 1,
    prompt: [
      { text: "Di " },
      { text: "grape", bold: true },
      { text: ". ¿Qué palabra tiene el mismo sonido de la " },
      { text: "a", bold: true },
      { text: "?" },
    ],
    options: [
      { value: "map", label: "map (mapa)", word: "map" },
      { value: "name", label: "name (nombre)", word: "name" },
    ],
    correct: "name",
    correctLabel: "name (nombre)",
  },
  {
    n: 2,
    prompt: [
      { text: "Ahora compara la " },
      { text: "i", bold: true },
      { text: " de " },
      { text: "time", bold: true },
      { text: " con la de " },
      { text: "kit (conjunto)", bold: true },
      { text: " y " },
      { text: "kite (cometa)", bold: true },
      { text: ". ¿Cuál coincide?" },
    ],
    options: [
      { value: "kit", label: "kit (conjunto)", word: "kit" },
      { value: "kite", label: "kite (cometa)", word: "kite" },
    ],
    correct: "kite",
    correctLabel: "kite (cometa)",
  },
];

// Module 04 part B: five vowel pairs from the interactive spec.
// `say` is the English pair Maya models, read in order by the browser voice (en-US).
export const RECORD_PAIRS = [
  { vowel: "A", first: "apple (manzana)", second: "grape (uva)", say: ["apple", "grape"] },
  { vowel: "E", first: "pen (bolígrafo)", second: "tree (árbol)", say: ["pen", "tree"] },
  { vowel: "I", first: "ticket (boleto)", second: "time (tiempo)", say: ["ticket", "time"] },
  { vowel: "O", first: "hot (caliente)", second: "open (abrir)", say: ["hot", "open"] },
  { vowel: "U", first: "bus (autobús)", second: "unit (unidad)", say: ["bus", "unit"] },
];

// The full spec also lists sport / yes / yellow for recording practice.
export const RECORD_KEYWORDS = { label: "Palabras clave", words: "sport / yes / yellow" };

// All recording rows, in the order the full spec gives.
export const RECORD_ROWS = [
  ...RECORD_PAIRS.map((pair) => ({ id: `vowel-${pair.vowel}`, label: pair.vowel, first: pair.first, second: pair.second, say: pair.say })),
  { id: "keywords", label: RECORD_KEYWORDS.label, first: RECORD_KEYWORDS.words, second: null },
];

// Compares a typed value with the expected one: case-insensitive, surrounding spaces ignored.
export function sameText(typed, expected) {
  return String(typed ?? "").trim().toLowerCase() === expected.toLowerCase();
}

// An item is correct when both the missing vowel and the full word are correct.
export function checkDictationItem(item, answer) {
  const vowelOk = sameText(answer?.vowel, item.vowel);
  const wordOk = sameText(answer?.word, item.word);
  return { vowelOk, wordOk, ok: vowelOk && wordOk };
}

// Score for all items, for example { correct: 3, total: 5 }.
export function scoreDictation(items, answers) {
  const correct = items.reduce((count, item, index) => {
    return count + (checkDictationItem(item, answers[index]).ok ? 1 : 0);
  }, 0);
  return { correct, total: items.length };
}

export function checkSoundRound(round, choice) {
  return choice === round.correct;
}

// The master listening track as a sequence of steps: each word twice, with a pause after each step.
export function buildMasterSequence() {
  const steps = [];
  for (const word of VOWEL_WORDS) {
    steps.push({ text: word, pauseMs: PAUSE_BETWEEN_WORDS_MS });
    steps.push({ text: word, pauseMs: PAUSE_BETWEEN_WORDS_MS });
  }
  for (const group of TRAP_GROUPS) {
    for (const entry of group.words) {
      steps.push({ text: entry.word, pauseMs: PAUSE_BETWEEN_WORDS_MS });
      steps.push({ text: entry.word, pauseMs: PAUSE_BETWEEN_WORDS_MS });
    }
  }
  return steps;
}

// Audio for the free sample lesson. Modular on purpose:
//
// - CLIP_FILES maps a clip key to a real audio file under public/. When a key has a file, that file plays.
// - When a key has no file, the browser's English speech voice plays the text instead. That is a temporary
//   fallback and is labelled as one in the UI (FALLBACK_LABEL). It is not Maya's voice.
//
// Adding a real clip later means adding one line to CLIP_FILES. No component code changes.

export const MASTER_KEY = "master-track";

// Real audio files. Empty until the client supplies them, for example:
// { [MASTER_KEY]: "/media/sample/master-track.mp3", "dictation-1": "/media/sample/ticket.mp3" }
export const CLIP_FILES = {};

export const FALLBACK_LABEL = "Voz sintética del navegador (temporal, no es la voz nativa)";

export function hasClipFile(key, clipFiles = CLIP_FILES) {
  return Boolean(clipFiles[key]);
}

// Speaks English text with the browser voice. Returns false when speech is not available.
export function speakEnglish(text, deps = {}) {
  const synth = deps.synth ?? (typeof window !== "undefined" ? window.speechSynthesis : undefined);
  const Utterance = deps.Utterance ?? (typeof window !== "undefined" ? window.SpeechSynthesisUtterance : undefined);
  if (!synth || !Utterance) return false;
  synth.cancel();
  const utterance = new Utterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.9;
  synth.speak(utterance);
  return true;
}

// Runs steps one after another. Each step speaks its text, then waits `pauseMs` before the next step.
// Returns a stop function. `speak` returns false if speech is unavailable, which ends the sequence.
export function playSequence(steps, deps) {
  const { speak, schedule = setTimeout, clear = clearTimeout, onDone } = deps;
  let index = 0;
  let timer = null;
  let stopped = false;

  function run() {
    if (stopped) return;
    if (index >= steps.length) {
      onDone?.();
      return;
    }
    const step = steps[index];
    index += 1;
    if (speak(step.text) === false) {
      onDone?.();
      return;
    }
    timer = schedule(run, step.pauseMs);
  }

  run();
  return function stop() {
    stopped = true;
    if (timer !== null) clear(timer);
    timer = null;
  };
}

// Plays one clip key. Uses the file when one is registered, otherwise the speech fallback.
// Returns { source: "file" | "speech" | "unsupported", stop }.
export function playClip(key, text, deps = {}) {
  const clipFiles = deps.clipFiles ?? CLIP_FILES;
  if (hasClipFile(key, clipFiles)) {
    const audio = deps.createAudio ? deps.createAudio(clipFiles[key]) : new Audio(clipFiles[key]);
    audio.play?.();
    return { source: "file", stop: () => audio.pause?.() };
  }
  const started = speakEnglish(text, deps);
  if (!started) return { source: "unsupported", stop: () => {} };
  const synth = deps.synth ?? (typeof window !== "undefined" ? window.speechSynthesis : undefined);
  return { source: "speech", stop: () => synth?.cancel() };
}

// Plays a word twice with a pause between the two, as the dictation items require.
export function isSpeechAvailable(deps = {}) {
  const synth = deps.synth ?? (typeof window !== "undefined" ? window.speechSynthesis : undefined);
  const Utterance = deps.Utterance ?? (typeof window !== "undefined" ? window.SpeechSynthesisUtterance : undefined);
  return Boolean(synth && Utterance);
}

// Plays a list of words in order, with `pauseMs` between them. A registered file for `key` plays instead.
export function playWords(key, words, pauseMs, deps = {}) {
  const clipFiles = deps.clipFiles ?? CLIP_FILES;
  if (hasClipFile(key, clipFiles)) return playClip(key, words.join(" "), deps);
  if (!isSpeechAvailable(deps)) return { source: "unsupported", stop: () => {} };
  const synth = deps.synth ?? (typeof window !== "undefined" ? window.speechSynthesis : undefined);
  const steps = words.map((text, i) => ({ text, pauseMs: i < words.length - 1 ? pauseMs : 0 }));
  const stop = playSequence(steps, {
    ...deps,
    speak: (text) => speakEnglish(text, deps),
  });
  return {
    source: "speech",
    stop: () => {
      stop();
      synth?.cancel();
    },
  };
}

// Plays one word twice with a pause between the repetitions (dictation format).
export function playTwice(key, word, pauseMs, deps = {}) {
  return playWords(key, [word, word], pauseMs, deps);
}

// Speech for the placement exam and the course. These calls resolve when the utterance ends, so a page can wait
// before a second reading or the next turn. Uses the browser's own voices: no audio files and no API.

const RATE_KEY = "sb_speech_rate";
export const SPEECH_RATES = { normal: 0.9, slow: 0.65 };

function browserSpeech() {
  if (typeof window === "undefined") return { synth: undefined, Utterance: undefined };
  return { synth: window.speechSynthesis, Utterance: window.SpeechSynthesisUtterance };
}

// "normal" or "slow", chosen by the student and kept on this device.
export function getSpeechSpeed() {
  if (typeof window === "undefined") return "normal";
  try {
    return window.localStorage.getItem(RATE_KEY) === "slow" ? "slow" : "normal";
  } catch {
    return "normal";
  }
}

export function setSpeechSpeed(speed) {
  try {
    window.localStorage.setItem(RATE_KEY, speed === "slow" ? "slow" : "normal");
    window.dispatchEvent(new Event(RATE_KEY));
  } catch {
    // Storage blocked: the choice lasts until the page closes.
  }
}

export function subscribeSpeechSpeed(onChange) {
  window.addEventListener(RATE_KEY, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(RATE_KEY, onChange);
    window.removeEventListener("storage", onChange);
  };
}

// Prefers the clearer natural voices that browsers ship (Google, Microsoft online, Apple), in the right accent.
function pickVoice(synth, lang) {
  const voices = synth.getVoices().filter((voice) => voice.lang.replace("_", "-").toLowerCase().startsWith(lang.slice(0, 2)));
  const exact = voices.filter((voice) => voice.lang.replace("_", "-").toLowerCase() === lang.toLowerCase());
  const pool = exact.length ? exact : voices;
  return pool.find((voice) => /natural|online|google|samantha|aria|jenny|paulina|sabina/i.test(voice.name)) || pool[0] || null;
}

// Speaks text, English (en-US) unless another language is given. Resolves true when it finishes, false if speech
// is unavailable or fails.
export function speakAndWait(text, { lang = "en-US", rate } = {}) {
  return new Promise((resolve) => {
    const { synth, Utterance } = browserSpeech();
    if (!synth || !Utterance) {
      resolve(false);
      return;
    }
    synth.cancel();
    const utterance = new Utterance(text);
    utterance.lang = lang;
    utterance.rate = rate ?? SPEECH_RATES[getSpeechSpeed()];
    const voice = pickVoice(synth, lang);
    if (voice) utterance.voice = voice;
    utterance.onend = () => resolve(true);
    utterance.onerror = () => resolve(false);
    synth.speak(utterance);
  });
}

export function stopSpeech() {
  const { synth } = browserSpeech();
  synth?.cancel();
}

export function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function isSpeechAvailable() {
  const { synth, Utterance } = browserSpeech();
  return Boolean(synth && Utterance);
}

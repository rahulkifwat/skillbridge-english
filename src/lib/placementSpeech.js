// Speech for the placement exam. Unlike speakEnglish in sampleAudio.js, these calls resolve when the
// utterance ends, so the exam can wait before a second reading or the next Alex turn.

function browserSpeech() {
  if (typeof window === "undefined") return { synth: undefined, Utterance: undefined };
  return { synth: window.speechSynthesis, Utterance: window.SpeechSynthesisUtterance };
}

// Speaks English text (en-US). Resolves true when it finishes, false if speech is unavailable or fails.
export function speakAndWait(text) {
  return new Promise((resolve) => {
    const { synth, Utterance } = browserSpeech();
    if (!synth || !Utterance) {
      resolve(false);
      return;
    }
    synth.cancel();
    const utterance = new Utterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.9;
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

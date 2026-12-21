// Keeps the active placement attempt in sessionStorage, so a page refresh does not lose it.
// Only the learner's own inputs and the attempt token are stored. Never answer keys, scores or review data:
// the whitelist below is the only thing written, and anything else is dropped on read and on write.
const KEY = "sb_placement_session";
const VERSION = 1;
const MAX_BYTES = 200 * 1024;
const STEPS = ["intro", "s1", "s2", "s3", "s4", "s5", "s6"];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function storage() {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage;
  } catch {
    return null; // Some browsers block storage entirely. The exam still works, it just cannot resume.
  }
}

// Keeps only the fields the exam is allowed to restore, with their expected shape.
export function sanitizeSession(raw) {
  if (!raw || typeof raw !== "object") return null;
  const out = { version: VERSION };

  if (STEPS.includes(raw.step)) out.step = raw.step;

  if (raw.intake && typeof raw.intake === "object") {
    out.intake = {
      name: typeof raw.intake.name === "string" ? raw.intake.name.slice(0, 120) : "",
      email: typeof raw.intake.email === "string" ? raw.intake.email.slice(0, 190) : "",
      whatsapp: typeof raw.intake.whatsapp === "string" ? raw.intake.whatsapp.slice(0, 30) : "",
    };
  }

  if (raw.answers && typeof raw.answers === "object") {
    const answers = {};
    for (const [n, letter] of Object.entries(raw.answers)) {
      if (/^\d{1,2}$/.test(n) && ["A", "B", "C"].includes(letter)) answers[n] = letter;
    }
    out.answers = answers;
  }

  if (typeof raw.notes === "string") out.notes = raw.notes.slice(0, 5000);

  if (raw.writing && typeof raw.writing === "object") {
    out.writing = {
      A: typeof raw.writing.A === "string" ? raw.writing.A.slice(0, 5000) : "",
      B: typeof raw.writing.B === "string" ? raw.writing.B.slice(0, 5000) : "",
    };
  }

  if (raw.attempt && typeof raw.attempt === "object") {
    const { id, token } = raw.attempt;
    if (typeof id === "string" && UUID.test(id) && typeof token === "string" && token.length >= 20 && token.length <= 200) {
      out.attempt = { id, token };
    }
  }

  return out;
}

export function readSession() {
  const store = storage();
  if (!store) return null;
  try {
    const text = store.getItem(KEY);
    if (!text || text.length > MAX_BYTES) return null;
    const parsed = JSON.parse(text);
    if (!parsed || parsed.version !== VERSION) return null;
    return sanitizeSession(parsed);
  } catch {
    return null;
  }
}

export function writeSession(state) {
  const store = storage();
  if (!store) return;
  try {
    const text = JSON.stringify(sanitizeSession({ ...state, version: VERSION }));
    if (text.length <= MAX_BYTES) store.setItem(KEY, text);
  } catch {
    // Quota or privacy mode: keep going without persistence.
  }
}

export function clearSession() {
  const store = storage();
  if (!store) return;
  try {
    store.removeItem(KEY);
  } catch {
    // Nothing else to do.
  }
}

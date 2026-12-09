// Form submission. The PDF specifies the form fields and the messages, but not the endpoint or the
// request format. Nothing is sent unless NEXT_PUBLIC_API_URL is set. Without it, submit() rejects
// with NOT_CONNECTED so the form shows the PDF's error message and no request leaves the browser.

export class NotConnectedError extends Error {
  constructor() {
    super("NOT_CONNECTED");
    this.name = "NotConnectedError";
  }
}

export async function submitForm(path, body, { fetchImpl = fetch } = {}) {
  const base = process.env.NEXT_PUBLIC_API_URL;
  if (!base) throw new NotConnectedError();

  const response = await fetchImpl(`${base.replace(/\/$/, "")}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    const error = new Error(`HTTP_${response.status}`);
    error.status = response.status;
    throw error;
  }
  return response.json().catch(() => ({}));
}

// Basic email check used by both forms. The server remains the authority.
export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value).trim());
}

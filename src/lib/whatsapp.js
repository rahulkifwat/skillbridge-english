// Same rule as backend/src/utils/whatsapp.js, so the form catches mistakes before the exam starts.
// Returns a WhatsApp number in international format, or null when it is not usable. Colombian mobile numbers may be
// written without the country code; any other country needs the leading "+".
export function normalizeWhatsapp(value) {
  const text = String(value ?? "").trim();
  if (!/^\+?[\d\s().-]+$/.test(text)) return null;
  const digits = text.replace(/\D/g, "");
  if (text.startsWith("+")) return /^[1-9]\d{7,14}$/.test(digits) && (!digits.startsWith("57") || /^573\d{9}$/.test(digits)) ? `+${digits}` : null;
  if (/^3\d{9}$/.test(digits)) return `+57${digits}`;
  return /^573\d{9}$/.test(digits) ? `+${digits}` : null;
}

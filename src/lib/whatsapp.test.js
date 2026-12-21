import test from "node:test";
import assert from "node:assert/strict";
import { normalizeWhatsapp } from "./whatsapp.js";
import { sanitizeSession } from "./placementSession.js";

test("Colombian numbers get +57, other countries need +", () => {
  for (const text of ["3001234567", "300 123 4567", "(300) 123-4567", "57 300 123 4567", "+573001234567"]) assert.equal(normalizeWhatsapp(text), "+573001234567", text);
  assert.equal(normalizeWhatsapp("+1 305 555 0100"), "+13055550100");
  for (const text of ["", null, "305555", "305 555 010", "604 123 4567", "+57 604 123 4567", "+12", "300 123 4567 ext 2"]) assert.equal(normalizeWhatsapp(text), null, String(text));
});

test("the draft keeps the WhatsApp number", () => {
  assert.equal(sanitizeSession({ intake: { name: "Ana", email: "a@b.co", whatsapp: "300 123 4567" } }).intake.whatsapp, "300 123 4567");
});

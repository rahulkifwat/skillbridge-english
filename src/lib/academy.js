// Academy WhatsApp line: +57 321 233 0170 (digits only, country code first).
export const ACADEMY_WHATSAPP = "573212330170";

// Opens a chat with the details the academy needs to match a transfer to an assessment.
export function assessmentPaymentLink({ name, id }) {
  const text = `Hola, quiero pagar mi evaluación de ubicación (COP 50.000).${name ? ` Nombre: ${name}.` : ""} Código: ${id.slice(0, 8)}.`;
  return `https://wa.me/${ACADEMY_WHATSAPP}?text=${encodeURIComponent(text)}`;
}

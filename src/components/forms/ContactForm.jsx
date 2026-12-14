"use client";

import { useRef, useState } from "react";
import { submitForm, isValidEmail } from "@/lib/api";

const EMPTY = { name: "", email: "", phone: "", topic: "", message: "" };
const FIELD_ORDER = ["name", "email", "phone", "topic", "message"];

// The backend accepts a fixed set of inquiry types (its INQUIRY_TYPES list). Each form topic maps to one.
// The PDF does not define this mapping; the owner should confirm it.
const INQUIRY_TYPE_BY_TOPIC = {
  inscripcion: "student",
  evaluacion: "student",
  acceso: "student",
  pagos: "other",
  otra: "other",
};

// Contact form (PDF page 9). Fields: full name, email, topic, message.
// The backend also needs a subject; the subject sent is the chosen topic's label, since the PDF has no subject field.
export default function ContactForm({ copy, locale }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const inFlight = useRef(false);
  const refs = useRef({});

  function validate() {
    const next = {};
    if (values.name.trim().length < 2) next.name = copy.errors.name;
    if (!isValidEmail(values.email)) next.email = copy.errors.email;
    if (!values.topic) next.topic = copy.errors.topic;
    if (values.message.trim().length < 1) next.message = copy.errors.message;
    else if (values.message.trim().length < 10) next.message = copy.errors.messageShort;
    return next;
  }

  function update(field) {
    return (event) => setValues((current) => ({ ...current, [field]: event.target.value }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    if (inFlight.current) return;

    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("error");
      const first = FIELD_ORDER.find((key) => next[key]);
      refs.current[first]?.focus();
      return;
    }

    inFlight.current = true;
    setStatus("submitting");
    try {
      const topic = copy.topics.find((item) => item.value === values.topic);
      await submitForm("/contact", {
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        inquiryType: INQUIRY_TYPE_BY_TOPIC[values.topic] || "other",
        subject: topic.label,
        message: values.message.trim(),
        locale,
      });
      setStatus("success");
      setValues(EMPTY);
    } catch {
      // Same message for every failure, so no server text or endpoint address is shown.
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  }

  const fieldClass = (hasError) =>
    `mt-1 w-full rounded-lg border bg-white px-4 py-3 text-base text-ink outline-none focus:ring-2 focus:ring-teal-600/30 ${
      hasError ? "border-red-500" : "border-slate-300 focus:border-teal-600"
    }`;

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5" aria-describedby="contact-form-status">
      <div>
        <label htmlFor="contact-name" className="block text-sm font-semibold text-ink">{copy.fields.name}</label>
        <input id="contact-name" ref={(el) => (refs.current.name = el)} type="text" autoComplete="name" value={values.name} onChange={update("name")} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} className={fieldClass(errors.name)} />
        {errors.name && <p id="contact-name-error" role="alert" className="mt-1 text-sm text-red-700">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-sm font-semibold text-ink">{copy.fields.email}</label>
        <input id="contact-email" ref={(el) => (refs.current.email = el)} type="email" autoComplete="email" value={values.email} onChange={update("email")} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} className={fieldClass(errors.email)} />
        {errors.email && <p id="contact-email-error" role="alert" className="mt-1 text-sm text-red-700">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="contact-phone" className="block text-sm font-semibold text-ink">{copy.fields.phone}</label>
        <input id="contact-phone" ref={(el) => (refs.current.phone = el)} type="tel" autoComplete="tel" value={values.phone} onChange={update("phone")} className={fieldClass(false)} />
      </div>

      <div>
        <label htmlFor="contact-topic" className="block text-sm font-semibold text-ink">{copy.fields.topic}</label>
        <select id="contact-topic" ref={(el) => (refs.current.topic = el)} value={values.topic} onChange={update("topic")} aria-invalid={Boolean(errors.topic)} aria-describedby={errors.topic ? "contact-topic-error" : undefined} className={fieldClass(errors.topic)}>
          <option value="">—</option>
          {copy.topics.map((topic) => (
            <option key={topic.value} value={topic.value}>{topic.label}</option>
          ))}
        </select>
        {errors.topic && <p id="contact-topic-error" role="alert" className="mt-1 text-sm text-red-700">{errors.topic}</p>}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-semibold text-ink">{copy.fields.message}</label>
        <textarea id="contact-message" ref={(el) => (refs.current.message = el)} rows={5} value={values.message} onChange={update("message")} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} className={fieldClass(errors.message)} />
        {errors.message && <p id="contact-message-error" role="alert" className="mt-1 text-sm text-red-700">{errors.message}</p>}
      </div>

      <div id="contact-form-status" aria-live="polite">
        {status === "success" && <p role="status" className="rounded-lg bg-teal-50 p-4 text-sm text-teal-900">{copy.success}</p>}
        {status === "error" && Object.keys(errors).length === 0 && <p role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-800">{copy.error}</p>}
      </div>

      {/* aria-disabled, not disabled: a disabled button drops keyboard focus. The in-flight guard blocks repeats. */}
      <button type="submit" aria-disabled={status === "submitting"} className={`inline-flex items-center rounded-lg bg-teal-600 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-700 ${status === "submitting" ? "opacity-60" : ""}`}>
        {copy.submit}
      </button>
    </form>
  );
}

"use client";

import { useRef, useState } from "react";
import { submitForm, isValidEmail } from "@/lib/api";

const EMPTY = {
  institution: "",
  contactName: "",
  contactRole: "",
  institutionalEmail: "",
  groupSize: "",
  phone: "",
  city: "",
};
const FIELD_ORDER = ["institution", "contactName", "contactRole", "institutionalEmail", "groupSize"];

// Partner form (PDF page 12). Fields: institution, contact name and role, institutional email,
// estimated group size.
export default function PartnerForm({ copy }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const inFlight = useRef(false);
  const refs = useRef({});

  function validate() {
    const next = {};
    if (!values.institution.trim()) next.institution = copy.errors.institution;
    if (!values.contactName.trim()) next.contactName = copy.errors.contactName;
    if (!values.contactRole.trim()) next.contactRole = copy.errors.contactRole;
    if (!isValidEmail(values.institutionalEmail)) next.institutionalEmail = copy.errors.institutionalEmail;
    const size = Number(values.groupSize);
    if (!values.groupSize || !Number.isInteger(size) || size < 1) next.groupSize = copy.errors.groupSize;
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
      await submitForm("/partners", {
        ...values,
        groupSize: Number(values.groupSize),
        phone: values.phone.trim(),
        city: values.city.trim(),
      });
      setStatus("success");
      setValues(EMPTY);
    } catch {
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  }

  const fieldClass = (hasError) =>
    `mt-1 w-full rounded-lg border bg-white px-4 py-3 text-base text-ink outline-none focus:ring-2 focus:ring-teal-600/30 ${
      hasError ? "border-red-500" : "border-slate-300 focus:border-teal-600"
    }`;

  const text = (id, field, type = "text") => (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-ink">{copy.fields[field]}</label>
      <input id={id} ref={(el) => (refs.current[field] = el)} type={type} min={type === "number" ? 1 : undefined} inputMode={type === "number" ? "numeric" : undefined} value={values[field]} onChange={update(field)} aria-invalid={Boolean(errors[field])} aria-describedby={errors[field] ? `${id}-error` : undefined} className={fieldClass(errors[field])} />
      {errors[field] && <p id={`${id}-error`} role="alert" className="mt-1 text-sm text-red-700">{errors[field]}</p>}
    </div>
  );

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      {text("partner-institution", "institution")}
      {text("partner-contact-name", "contactName")}
      {text("partner-contact-role", "contactRole")}
      {text("partner-email", "institutionalEmail", "email")}
      {text("partner-group-size", "groupSize", "number")}
      {text("partner-phone", "phone", "tel")}
      {text("partner-city", "city")}

      <div className="sm:col-span-2" aria-live="polite">
        {status === "success" && <p role="status" className="rounded-lg bg-teal-50 p-4 text-sm text-teal-900">{copy.success}</p>}
        {status === "error" && Object.keys(errors).length === 0 && <p role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-800">{copy.error}</p>}
      </div>

      <div className="sm:col-span-2">
        {/* aria-disabled, not disabled: a disabled button drops keyboard focus. The in-flight guard blocks repeats. */}
        <button type="submit" aria-disabled={status === "submitting"} className={`inline-flex items-center rounded-lg bg-teal-600 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-700 ${status === "submitting" ? "opacity-60" : ""}`}>
          {copy.submit}
        </button>
      </div>
    </form>
  );
}

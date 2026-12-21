// Client calls for the placement assessment. All calls go through the same-origin /api rewrite.
// Learner calls that belong to an attempt carry the attempt token (X-Placement-Token). A signed-in student who owns
// the attempt can call the same routes with the session cookie instead (used for the C1 check and reports).
// Evaluator calls rely on the httpOnly session cookie.
import { NotConnectedError } from "./api.js";

function base() {
  const value = process.env.NEXT_PUBLIC_API_URL;
  if (!value) throw new NotConnectedError();
  return value.replace(/\/$/, "");
}

export class PlacementApiError extends Error {
  constructor(status, message, data = {}) {
    super(message);
    this.name = "PlacementApiError";
    this.status = status;
    this.missing = data.missing || [];
    this.retryAfter = data.retryAfter || null;
  }
}

async function readJson(response) {
  return response.json().catch(() => ({}));
}

function failure(response, json) {
  return new PlacementApiError(response.status, json.message || `HTTP_${response.status}`, json);
}

// Token calls never send cookies; session calls always do.
export async function call(path, { method = "GET", body, token, headers = {} } = {}) {
  const init = { method, credentials: token ? "omit" : "include", headers: { ...headers } };
  if (token) init.headers["X-Placement-Token"] = token;
  if (body !== undefined) {
    init.headers["Content-Type"] = "application/json";
    init.body = JSON.stringify(body);
  }
  const response = await fetch(`${base()}${path}`, init);
  const json = await readJson(response);
  if (!response.ok) throw failure(response, json);
  return json.data ?? json;
}

// ----- Learner: exam attempt -----

export function createAttempt(payload) {
  return call("/placement/submissions", { method: "POST", body: payload });
}

export function attemptStatus(id, token) {
  return call(`/placement/submissions/${id}/status`, { token });
}

// Uploads one recording. Pass a token for the exam, or omit it to use the signed-in owner's session (C1 follow-ups).
export async function uploadRecording({ id, token, part, turn, blob, fileName }) {
  const type = (blob.type || "audio/webm").split(";")[0];
  const headers = {
    "Content-Type": type,
    "X-File-Name": encodeURIComponent(fileName || `${part}${turn}`).slice(0, 120),
  };
  if (token) headers["X-Placement-Token"] = token;
  const response = await fetch(`${base()}/placement/submissions/${id}/audio/${part}/${turn}`, {
    method: "POST",
    credentials: token ? "omit" : "include",
    headers,
    body: blob,
  });
  const json = await readJson(response);
  if (!response.ok) throw failure(response, json);
  return json.data ?? json;
}

export function finalizeAttempt(id, token, speakingLog) {
  return call(`/placement/submissions/${id}/finalize`, { method: "POST", token, body: { speakingLog } });
}

// ----- Learner: C1 check (token or owner session) -----

export function c1Content(id, token) {
  return call(`/placement/submissions/${id}/c1`, { token });
}

export function c1Submit(id, writing, token) {
  return call(`/placement/submissions/${id}/c1`, { method: "POST", token, body: { writing } });
}

// ----- Student account (existing auth) -----

export function login(email, password) {
  return call("/auth/login", { method: "POST", body: { email, password } });
}

export function register({ fullName, email, password }) {
  return call("/auth/register", { method: "POST", body: { fullName, email, password, role: "student", academy: "global" } });
}

export function logout() {
  return call("/auth/logout", { method: "POST" });
}

export function requestPasswordReset(email) {
  return call("/auth/password/forgot", { method: "POST", body: { email } });
}

export function resetPassword(token, password) {
  return call("/auth/password/reset", { method: "POST", body: { token, password } });
}

export function currentUser() {
  return call("/auth/me");
}

export function myPlacementAttempts() {
  return call("/placement/reports/mine");
}

export function studentReportUrl(id) {
  return `${base()}/placement/reports/${id}/pdf`;
}

// ----- Evaluator (signed in, role-checked by the API) -----

const admin = (path, options = {}) => call(`/placement/admin${path}`, options);

export function listSubmissions(params = {}) {
  const query = new URLSearchParams(Object.entries(params).filter(([, v]) => v)).toString();
  return admin(`/submissions${query ? `?${query}` : ""}`);
}

export function getSubmission(id) {
  return admin(`/submissions/${id}`);
}

export function saveReview(id, review) {
  return admin(`/submissions/${id}/review`, { method: "PATCH", body: review });
}

export function finalizeReview(id) {
  return admin(`/submissions/${id}/finalize`, { method: "POST" });
}

// payment: { paid: true, method, reference } or { paid: false }
export function savePayment(id, payment) {
  return admin(`/submissions/${id}/payment`, { method: "PATCH", body: payment });
}

export function audioUrl(id, part, turn) {
  return `${base()}/placement/admin/submissions/${id}/audio/${part}/${turn}`;
}

export function reportUrl(id) {
  return `${base()}/placement/admin/submissions/${id}/report.pdf`;
}

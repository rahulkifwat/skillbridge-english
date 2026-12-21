// Course progress for the signed-in student. The backend grades every attempt and decides what is open.
// Every call returns progress as { fullAccess, units: [...] }.
import { call } from "./placementApi.js";

export const PASS_SCORE = 20; // of 25, shown in the instructions

export function courseProgress() {
  return call("/courses/progress");
}

export function completePart(unit, lessonId, part) {
  return call(`/courses/units/${unit}/lessons/${lessonId}/parts`, { method: "POST", body: { part } });
}

export function submitLesson(unit, lessonId, answers) {
  return call(`/courses/units/${unit}/lessons/${lessonId}/submit`, { method: "POST", body: { answers } });
}

export function submitCapstone(unit, answers) {
  return call(`/courses/units/${unit}/capstone/submit`, { method: "POST", body: { answers } });
}

export const unitHref = (unit) => `/mi-espacio/unidad-${unit}`;

export function unitProgress(progress, unit) {
  return progress.units.find((item) => item.unit === unit);
}

// The unit the student is working on: the first open one not passed yet, or the last one.
export function currentUnit(progress) {
  return progress.units.find((unit) => unit.unlocked && !unit.passed) || progress.units.at(-1);
}

// Where "Current lesson" goes: the first open lesson not passed yet, then the capstone, then the unit page.
export function currentLessonHref(progress) {
  const unit = currentUnit(progress);
  const lesson = unit.lessons.find((item) => item.unlocked && !item.passed);
  if (lesson) return `${unitHref(unit.unit)}/${lesson.id}`;
  return unit.passed ? unitHref(unit.unit) : `${unitHref(unit.unit)}/capstone`;
}

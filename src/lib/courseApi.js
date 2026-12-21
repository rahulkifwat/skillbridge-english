// Course progress for the signed-in student. The backend grades every attempt and decides which lessons are open.
import { call } from "./placementApi.js";

export const PASS_SCORE = 20; // of 25, shown in the instructions
export const CAPSTONE_PASS = 32; // of 40, shown in the instructions

export function unit1Progress() {
  return call("/courses/unit-1/progress");
}

export function completePart(lessonId, part) {
  return call(`/courses/unit-1/lessons/${lessonId}/parts`, { method: "POST", body: { part } });
}

export function submitLesson(lessonId, answers) {
  return call(`/courses/unit-1/lessons/${lessonId}/submit`, { method: "POST", body: { answers } });
}

export function submitCapstone(answers) {
  return call("/courses/unit-1/capstone/submit", { method: "POST", body: { answers } });
}

// Where "Current lesson" goes: the first open lesson not passed yet, then the capstone.
export function currentLessonHref(progress) {
  const lesson = progress.lessons.find((item) => item.unlocked && !item.passed);
  if (lesson) return `/mi-espacio/unidad-1/${lesson.id}`;
  return progress.capstone.passed ? "/mi-espacio/unidad-1" : "/mi-espacio/unidad-1/capstone";
}

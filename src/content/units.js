// Every published unit. The backend list is backend/src/data/courseUnits.js.
import { UNIT1 } from "./unit1.js";
import { UNIT2 } from "./unit2.js";
import { UNIT3 } from "./unit3.js";
import { UNIT4 } from "./unit4.js";
import { UNIT5 } from "./unit5.js";

export const UNITS = [UNIT1, UNIT2, UNIT3, UNIT4, UNIT5];

// The part of each unit that the menus and tables need, without the lesson content.
export const UNIT_SUMMARIES = UNITS.map(({ number, name, cefr, lessons }) => ({
  number,
  name,
  cefr,
  lessons: lessons.map((lesson) => ({ id: lesson.id, number: lesson.number, title: lesson.title })),
}));

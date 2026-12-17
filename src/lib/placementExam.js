// Placement assessment content and scoring, from "SkillBridge Placement Assessment Master Spec (v4)".
// Sections 01–04 are auto-graded (40 points). Sections 05–06 are rubric-graded by a human evaluator (60 points).
// Nothing here decides a unit for the student: the exam screen never shows a score.

export const AUTO_MAX = 40;
export const HUMAN_MAX = 60;

// Items are 1-based. `key` is the letter of the correct option (A, B or C).
const item = (n, prompt, options, key) => ({ n, prompt, options, key });

export const SECTION_01 = {
  id: "01",
  title: "Gramática / Grammar",
  pointsEach: 1,
  instruction: "Elige la mejor opción (A, B o C) para cada oración. / Choose the best option (A, B, or C) for each sentence.",
  items: [
    item(1, "My name ___ Ana.", ["am", "is", "are"], "B"),
    item(2, "Leo and I ___ in Bogotá.", ["live", "lives", "living"], "A"),
    item(3, "___ your sister work here?", ["Do", "Is", "Does"], "C"),
    item(4, "We ___ the bus yesterday.", ["miss", "missed", "missing"], "B"),
    item(5, "When the lights went out, I ___ dinner.", ["was cooking", "cooked", "cook"], "A"),
    item(6, "Marta has worked here ___ 2022.", ["for", "from", "since"], "C"),
    item(7, "If I had more time, I ___ another course.", ["will take", "would take", "took"], "B"),
    item(8, "By the time we arrived, the last train ___.", ["had left", "has left", "leaves"], "A"),
    item(9, "Had I seen the notice, I ___ earlier.", ["will arrive", "would arrive", "would have arrived"], "C"),
    item(10, "Rarely ___ such a clear explanation.", ["I have heard", "have I heard", "I heard"], "B"),
  ],
};

export const SECTION_02 = {
  id: "02",
  title: "Vocabulario / Vocabulary",
  pointsEach: 1,
  instruction: "Elige la mejor opción (A, B o C) para cada oración. / Choose the best option (A, B, or C) for each sentence.",
  items: [
    item(11, "I am thirsty. Can I have some ___?", ["water", "paper", "weather"], "A"),
    item(12, "Please ___ your name on this line.", ["drive", "open", "write"], "C"),
    item(13, "The bus is full. There are no empty ___.", ["tickets", "seats", "windows"], "B"),
    item(14, "Keep the ___ as proof of payment.", ["receipt", "recipe", "refund"], "A"),
    item(15, "We need more time. Can we ___ the meeting until Friday?", ["cancel", "attend", "postpone"], "C"),
    item(16, "The two dates are different. Please ___ which one is correct.", ["guess", "confirm", "ignore"], "B"),
    item(17, "We have only $20 left. Our budget is ___.", ["limited", "endless", "careless"], "A"),
    item(18, "The figures are preliminary. They may ___.", ["vanish", "remain fixed", "change"], "C"),
    item(19, "The new policy had an unintended consequence. The result was ___.", ["planned", "unexpected", "required"], "B"),
    item(20, "Her approval was contingent on funding. It ___ funding.", ["depended on", "replaced", "rejected"], "A"),
  ],
};

export const SECTION_03 = {
  id: "03",
  title: "Lectura / Reading",
  pointsEach: 2,
  instruction: "Lee cada texto corto y elige la mejor respuesta (A, B o C). / Read each short text and choose the best answer (A, B, or C).",
  passages: [
    {
      id: "A",
      title: "Un mensaje de Kim (preguntas 21–22) / A message from Kim (Items 21–22)",
      text:
        "\"Our Saturday class usually meets at the library. This week the library is closed, so meet me at the café next door at nine. Bring a pencil. I have copies of the worksheet for everyone.\"",
    },
    {
      id: "B",
      title: "Una prueba en el mostrador de servicio (preguntas 23–25) / A trial at the service desk (Items 23–25)",
      text:
        "\"In May, the center opened an hour earlier on Tuesdays. Average waiting time fell from 20 minutes to 12. That same month, a second employee joined the morning shift. Only six visitors arrived before the old opening time, but several said the extra hour let them get to work on time. The manager wants to keep both employees and alternate early and regular openings for four more Tuesdays before deciding.\"",
    },
  ],
  items: [
    item(21, "Where is class this Saturday?", ["At the library", "At the café", "Online"], "B"),
    item(22, "What should students bring?", ["A worksheet", "A notebook", "A pencil"], "C"),
    item(23, "How much shorter was the average wait?", ["8 minutes", "12 minutes", "20 minutes"], "A"),
    item(24, "Why is the effect of opening earlier unclear?", ["Fewer people visited in May.", "Staffing also changed.", "Tuesdays were holidays."], "B"),
    item(25, "What would the next trial help the manager compare?", ["Two different months", "One employee against two", "Two opening times with equal staffing"], "C"),
  ],
};

export const SECTION_04 = {
  id: "04",
  title: "Comprensión auditiva / Listening",
  pointsEach: 2,
  instruction: "Escucha cada audio. / Listen to each recording.",
  // Scripts are spoken only. They are never shown on screen (Master spec, section 4).
  scripts: [
    {
      id: "A",
      title: "Mensaje telefónico (preguntas 26–28) / Phone message (Items 26–28)",
      text:
        "Hi, this is Ben from the language center. We have to move your Tuesday appointment. We can see you on Thursday at ten instead. Please bring your ID card. If Thursday works for you, there's no need to call. If it doesn't, phone us before Friday so we can find another time.",
    },
    {
      id: "B",
      title: "Actualización de una tienda (preguntas 29–30) / A store update (Items 29–30)",
      text:
        "I know we sold nearly all our gift boxes last week, and I can see why you want to order more. But remember, there was a festival across the street. We rarely get that many customers. Let's see what happens on Monday and Tuesday. If sales stay that high on both days, I'll place another order on Wednesday.",
    },
  ],
  items: [
    item(26, "What day is the new appointment?", ["Thursday", "Tuesday", "Friday"], "A"),
    item(27, "What should the visitor bring?", ["A photo", "An ID card", "A letter"], "B"),
    item(28, "What should the visitor do if the new time works?", ["Call back", "Send an email", "Do nothing"], "C"),
    item(29, "Why does the speaker hesitate to order more boxes?", ["Prices rose.", "Last week was unusual.", "The shelves are full."], "B"),
    item(30, "What would make the speaker place another order?", ["High sales on two more days", "A new discount", "A late delivery"], "A"),
  ],
};

export const MCQ_SECTIONS = [SECTION_01, SECTION_02, SECTION_03, SECTION_04];

export const WRITING_TASKS = {
  A: {
    min: 25,
    max: 40,
    prompt:
      "Introduce yourself to a classmate. Say where you live and when you can study together. / Preséntate a un compañero. Dile dónde vives y cuándo pueden estudiar juntos.",
  },
  B: {
    min: 70,
    max: 100,
    prompt:
      "Your class can meet online or in person. Write to the director. Recommend one option, explain a benefit and a drawback, and suggest a way to address the drawback. / Tu clase puede reunirse en línea o de forma presencial. Escribe al director. Recomienda una opción, explica una ventaja y una desventaja y propone cómo resolver esa dificultad.",
  },
};

// Section 06 (Alex). Each part is a list of Alex's turns, spoken in order.
export const SPEAKING_PARTS = [
  {
    id: "A",
    title: "Una mañana típica · 2 minutos / A typical morning · 2 minutes",
    turns: [
      "Hi, I'm Alex. What should I call you?",
      "Nice to meet you. What do you usually do in the morning?",
      "What did you do yesterday morning?",
    ],
  },
  {
    id: "B",
    title: "Cambiar una reserva · 3 minutos / Change a booking · 3 minutes",
    turns: [
      "You booked a class for Monday at nine in the morning. I work at the front desk. Hello, how can I help you?",
      "I have Tuesday at ten in the morning or Thursday at four in the afternoon. Which works for you?",
      "Yes, that's right. Could you confirm the day and time for me?",
    ],
  },
  {
    id: "C",
    title: "Elegir un horario · 3 minutos / Choose a schedule · 3 minutes",
    turns: [
      "We can offer one long class or three short classes each week. What are the advantages of each?",
      "Which would you recommend for our students, and why?",
      "Some students travel an hour each way. How would you change your plan for them?",
    ],
  },
];

export const NEUTRAL_CLOSING = {
  en: "Thank you. You've finished the interview. We'll review your answers and recommend a starting unit.",
  es: "Gracias. Terminaste la entrevista. Revisaremos tus respuestas y te indicaremos en qué nivel y unidad comenzar.",
};

// Starting-unit table (Master spec, section 7). Used by the evaluator tool only, never shown to the student.
export const STARTING_UNITS = [
  { min: 0, max: 24, cefr: "A1", unit: 1, title: "The English alphabet" },
  { min: 25, max: 44, cefr: "A2", unit: 8, title: "Transportation and travel" },
  { min: 45, max: 64, cefr: "B1", unit: 14, title: "Telling stories and reporting news" },
  { min: 65, max: 84, cefr: "B2", unit: 19, title: "Ideas, evidence, and media" },
  { min: 85, max: 100, cefr: "C1 prep", unit: 23, title: "Advanced argument and synthesis" },
];

// Counts the items the student answered correctly and returns the points for one section.
export function scoreSection(section, answers) {
  const correct = section.items.filter((q) => answers[q.n] === q.key).length;
  return { correct, points: correct * section.pointsEach, max: section.items.length * section.pointsEach };
}

// Auto-graded total for sections 01–04 (max 40).
export function scoreAuto(answers) {
  return MCQ_SECTIONS.reduce(
    (sum, section) => {
      const result = scoreSection(section, answers);
      return { points: sum.points + result.points, max: sum.max + result.max };
    },
    { points: 0, max: 0 },
  );
}

// Rubric: five criteria rated 0–3, summed (/15), times two (/30).
export function rubricScore(ratings) {
  if (ratings.length !== 5 || ratings.some((r) => !Number.isInteger(r) || r < 0 || r > 3)) {
    throw new RangeError("Five integer ratings from 0 to 3 are required.");
  }
  return ratings.reduce((sum, r) => sum + r, 0) * 2;
}

export function startingUnit(total) {
  return STARTING_UNITS.find((band) => total >= band.min && total <= band.max) ?? null;
}

export function countWords(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

// Live feedback only. It never blocks submission (Master spec, section 5).
export function wordStatus(text, { min, max }) {
  const count = countWords(text);
  if (count === 0) return "empty";
  if (count < min) return "short";
  if (count > max) return "long";
  return "ok";
}

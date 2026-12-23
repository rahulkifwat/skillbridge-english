"use client";

import { useState } from "react";
import Image from "next/image";
import SpeakButton from "@/components/course/SpeakButton";
import { speakAndWait, wait } from "@/lib/placementSpeech";

// Picture pages from the illustrated unit PDFs. This practice is not scored, so its answers live here.
const PANEL = "space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm";
const CARD_BASE = "flex flex-col items-center gap-1 rounded-xl border p-3 text-center transition hover:border-teal-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-700";
const CARD = `${CARD_BASE} border-slate-200 bg-slate-50 hover:bg-teal-50`;
// The five main vowels are yellow, as in the illustrated PDF.
const VOWEL_CARD = `${CARD_BASE} border-amber-300 bg-amber-100 hover:bg-amber-200`;
const OPTION = "rounded-lg border px-4 py-2 text-sm font-semibold";
const INPUT = "w-full rounded-lg border border-slate-300 bg-white p-3 text-base";

const say = (text) => speakAndWait(text);
const fill = (sentence, answer) => sentence.replace("___", answer);

function Picture({ src, alt, size = 120 }) {
  return <Image src={src} alt={alt} width={size} height={size} className="h-auto w-full max-w-[120px] rounded-lg bg-white" />;
}

// Tap a card to hear the word.
function WordCards({ words, t }) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600">{t("Toca cada imagen para escucharla. Luego tapa las palabras y nombra cada dibujo.", "Tap each picture to hear it. Then cover the words and name each picture.")}</p>
        <SpeakButton text={words.map((word) => word.word)} gap={700} label={t("Escuchar todas", "Hear them all")} title={t("Escuchar todas las palabras", "Hear all the words")} />
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {words.map((word) => (
          <li key={word.word}>
            <button type="button" onClick={() => say(word.word)} className={`${CARD} w-full`} aria-label={`▶ ${word.word}, ${word.es}`}>
              <Picture src={word.image} alt="" />
              <span lang="en" className="text-base font-semibold text-ink">{word.word}</span>
              <span className="text-xs text-teal-800">{word.ipa}</span>
              <span lang="es" className="text-xs text-slate-600">{word.es}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Alphabet({ cards, t }) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600">{t("Toca una letra: oirás su nombre y la palabra. Las vocales están en amarillo.", "Tap a letter to hear its name and the word. Vowels are in yellow.")}</p>
        <SpeakButton text={cards.map((card) => card.letter)} gap={450} label={t("Escuchar el alfabeto", "Hear the alphabet")} />
      </div>
      <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {cards.map((card) => (
          <li key={card.letter}>
            <button
              type="button"
              onClick={async () => {
                await say(card.letter);
                await wait(300);
                await say(card.word);
              }}
              aria-label={`▶ ${card.letter}, ${card.word}, ${card.es}`}
              className={`${"AEIOU".includes(card.letter) ? VOWEL_CARD : CARD} w-full`}
            >
              <span lang="en" className="text-2xl font-bold text-ink">{card.letter} {card.letter.toLowerCase()}</span>
              <span className="text-xs text-teal-800">{card.ipa}</span>
              <Picture src={card.image} alt="" />
              <span lang="en" className="text-sm font-semibold text-ink">{card.word}</span>
              <span lang="es" className="text-xs text-slate-600">{card.es}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// The phone alphabet, and a box that spells any name aloud.
function Spelling({ rows, t }) {
  const [name, setName] = useState("");
  // "Mía" is spelled M-I-A: accents are dropped, as on an English form.
  const letters = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z]/g, "").split("");
  const code = Object.fromEntries(rows.map((row) => [row.letter, row.code]));
  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">{t("Para confirmar una letra por teléfono, di «B as in Bravo». Toca una letra para escucharla.", "To confirm a letter on the phone, say “B as in Bravo”. Tap a letter to hear it.")}</p>
      <ul className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-9">
        {rows.map((row) => (
          <li key={row.letter}>
            <button type="button" onClick={() => say(`${row.letter} as in ${row.code}`)} className="w-full rounded-lg bg-slate-50 px-2 py-2 text-center hover:bg-teal-50" aria-label={`▶ ${row.letter} as in ${row.code}`}>
              <span className="block text-lg font-bold text-ink">{row.letter}</span>
              <span lang="en" className="block text-xs text-slate-700">{row.code}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto] sm:items-end">
        <label className="block">
          <span className="text-sm font-semibold text-ink">{t("Escribe un nombre para escuchar cómo se deletrea", "Type a name to hear how it is spelled")}</span>
          <input type="text" value={name} maxLength={30} onChange={(e) => setName(e.target.value)} className={`mt-1 ${INPUT}`} autoComplete="off" />
        </label>
        <SpeakButton text={letters.length ? letters.join(", ") : ""} label={t("Deletrear", "Spell it")} title={t("Deletrear el nombre", "Spell the name")} />
        <SpeakButton text={letters.map((letter) => `${letter} as in ${code[letter]}`)} gap={400} label={t("Con el código", "With the code")} title={t("Deletrear con el alfabeto telefónico", "Spell with the phone alphabet")} />
      </div>
    </div>
  );
}

// Short and long vowels, then a listening quiz from the answer page.
function Vowels({ pairs, t }) {
  const [answers, setAnswers] = useState({});
  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">{t("Una letra puede sonar de dos formas. Escucha cada par y repítelo dos veces.", "A letter can sound two ways. Hear each pair and repeat it twice.")}</p>
      <ul className="grid gap-4 md:grid-cols-2">
        {pairs.map((pair) => (
          <li key={pair.letter} className="space-y-3 rounded-xl border border-slate-200 p-4">
            <p className="text-lg font-bold text-ink">{pair.letter}</p>
            <div className="grid grid-cols-2 gap-3">
              {[["short", t("Corta", "Short")], ["long", t("Larga", "Long")]].map(([kind, label]) => (
                <button key={kind} type="button" onClick={() => say(pair[kind].word)} className={CARD} aria-label={`▶ ${pair[kind].word}, ${label}`}>
                  <Picture src={pair[kind].image} alt="" />
                  <span lang="en" className="text-base font-semibold text-ink">{pair[kind].word}</span>
                  <span className="text-xs text-teal-800">{pair[kind].ipa}</span>
                  <span className="text-xs font-semibold uppercase text-slate-500">{label}</span>
                </button>
              ))}
            </div>
            <p className="text-sm text-slate-700">{pair.tip}</p>
            <div className="space-y-2">
              <p className="text-sm font-semibold text-ink">{t("Escucha y elige: ¿corta o larga?", "Listen and choose: short or long?")}</p>
              <ol className="flex flex-wrap gap-3">
                {pair.quiz.map((item, i) => {
                  const id = `${pair.letter}${i}`;
                  const chosen = answers[id];
                  return (
                    <li key={id} className="flex items-center gap-1 rounded-lg bg-slate-50 p-2">
                      <SpeakButton text={item.word} label={String(i + 1)} title={t(`Escuchar palabra ${i + 1}`, `Hear word ${i + 1}`)} />
                      {[false, true].map((long) => (
                        <button
                          key={String(long)}
                          type="button"
                          onClick={() => setAnswers((a) => ({ ...a, [id]: long }))}
                          aria-pressed={chosen === long}
                          className={`${OPTION} ${chosen === long ? (long === item.long ? "border-emerald-600 bg-emerald-50 text-emerald-900" : "border-red-600 bg-red-50 text-red-800") : "border-slate-300 text-ink"}`}
                        >
                          {long ? t("L", "L") : t("C", "S")}
                        </button>
                      ))}
                      {chosen !== undefined && <span className="sr-only">{chosen === item.long ? t("Correcto", "Correct") : t("Incorrecto", "Incorrect")}</span>}
                    </li>
                  );
                })}
              </ol>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// 0-100: tap to hear, then a random number to write down.
function Numbers({ numbers, t }) {
  const [target, setTarget] = useState(null);
  const [typed, setTyped] = useState("");
  const [verdict, setVerdict] = useState(null);

  async function next() {
    const pick = numbers[Math.floor(Math.random() * numbers.length)];
    setTarget(pick);
    setTyped("");
    setVerdict(null);
    await say(pick.word.replace("-", " "));
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">{t("Toca un número para escucharlo. Fíjate en la diferencia entre thirteen y thirty.", "Tap a number to hear it. Notice the difference between thirteen and thirty.")}</p>
      <ul className="grid grid-cols-5 gap-1 sm:grid-cols-10">
        {numbers.map((number) => (
          <li key={number.n}>
            <button type="button" onClick={() => say(number.word.replace("-", " "))} title={number.word} aria-label={`▶ ${number.n}, ${number.word}`} className="w-full rounded-md bg-slate-50 py-2 text-center text-base font-semibold text-ink hover:bg-teal-50">
              {number.n}
            </button>
          </li>
        ))}
      </ul>
      <div className="space-y-2 rounded-xl bg-slate-50 p-4">
        <p className="text-sm font-semibold text-ink">{t("Prueba de oído: escucha y escribe el número.", "Listening check: hear the number and write it.")}</p>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={next} className={`${OPTION} border-teal-700 bg-teal-700 text-white`}>{target ? t("Otro número", "Another number") : t("Empezar", "Start")}</button>
          {target && <SpeakButton text={target.word.replace("-", " ")} label={t("Repetir", "Repeat")} />}
        </div>
        {target && (
          <form
            className="flex flex-wrap items-center gap-3"
            onSubmit={(event) => {
              event.preventDefault();
              setVerdict(Number(typed.trim()) === target.n);
            }}
          >
            <input type="text" inputMode="numeric" value={typed} onChange={(e) => setTyped(e.target.value)} className="w-28 rounded-lg border border-slate-300 bg-white p-2 text-base" aria-label={t("Número que oíste", "Number you heard")} />
            <button type="submit" className={`${OPTION} border-teal-700 text-teal-800`}>{t("Comprobar", "Check")}</button>
            {verdict !== null && (
              <p role="status" className={verdict ? "text-sm font-semibold text-emerald-800" : "text-sm font-semibold text-red-700"}>
                {verdict ? t("¡Correcto!", "Correct!") : `${t("Era", "It was")} ${target.n} (${target.word})`}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}

// Label the pictures, then choose the right form in two sentences.
function Challenge({ challenge, words, t }) {
  const [labels, setLabels] = useState({});
  const [chosen, setChosen] = useState({});
  const byWord = Object.fromEntries((words || []).map((word) => [word.word, word]));
  const choices = challenge.pictures ? [...challenge.pictures].sort() : [];

  async function choose(i, option, sentence) {
    setChosen((c) => ({ ...c, [i]: option }));
    if (option === sentence.answer) await say(fill(sentence.text, sentence.answer));
  }

  return (
    <div className="space-y-5">
      {challenge.title && <h3 className="text-base font-semibold text-ink">{challenge.title[t("es", "en")]}</h3>}
      {challenge.pictures && (
        <div className="space-y-2">
          <p className="text-sm text-slate-600">{t("Elige la palabra de cada imagen.", "Choose the word for each picture.")}</p>
          <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {challenge.pictures.map((answer, i) => {
              const value = labels[i] || "";
              return (
                <li key={answer} className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 p-3">
                  <Picture src={byWord[answer].image} alt={t(`Imagen ${i + 1}`, `Picture ${i + 1}`)} />
                  <select
                    value={value}
                    onChange={(e) => {
                      setLabels((l) => ({ ...l, [i]: e.target.value }));
                      if (e.target.value === answer) say(answer);
                    }}
                    aria-label={t(`Palabra de la imagen ${i + 1}`, `Word for picture ${i + 1}`)}
                    className={`w-full rounded-lg border p-2 text-base ${!value ? "border-slate-300" : value === answer ? "border-emerald-600 bg-emerald-50" : "border-red-600 bg-red-50"}`}
                  >
                    <option value="">—</option>
                    {choices.map((choice) => (
                      <option key={choice} value={choice}>{choice}</option>
                    ))}
                  </select>
                </li>
              );
            })}
          </ol>
        </div>
      )}
      {challenge.scene && (
        <div className="flex flex-wrap gap-3" aria-hidden="true">
          {challenge.scene.map((src) => (
            <Image key={src} src={src} alt="" width={96} height={96} className="rounded-lg bg-slate-50" />
          ))}
        </div>
      )}
      <ol className="space-y-3">
        {challenge.sentences.map((sentence, i) => {
          const pick = chosen[i];
          return (
            <li key={sentence.text} className="space-y-2 rounded-xl bg-slate-50 p-4">
              {sentence.hint && <p className="text-sm text-slate-600">{sentence.hint}</p>}
              <p lang="en" className="text-base font-semibold text-ink">{pick === sentence.answer ? fill(sentence.text, sentence.answer) : sentence.text}</p>
              <div className="flex flex-wrap gap-2">
                {sentence.options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => choose(i, option, sentence)}
                    aria-pressed={pick === option}
                    className={`${OPTION} ${pick === option ? (option === sentence.answer ? "border-emerald-600 bg-emerald-50 text-emerald-900" : "border-red-600 bg-red-50 text-red-800") : "border-slate-300 bg-white text-ink"}`}
                  >
                    {option}
                  </button>
                ))}
                {pick === sentence.answer && <SpeakButton text={fill(sentence.text, sentence.answer)} title={t("Escuchar la oración", "Hear the sentence")} />}
              </div>
              {pick && pick !== sentence.answer && <p role="status" className="text-sm text-red-700">{t("Inténtalo otra vez.", "Try again.")}</p>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

// Hear a detail and type it.
function Dictation({ dictation, t }) {
  const [typed, setTyped] = useState({});
  const [checked, setChecked] = useState(false);
  const clean = (value) => String(value).toLowerCase().replace(/[^a-z0-9@.]/g, "");
  return (
    <div className="space-y-3">
      <h3 className="text-base font-semibold text-ink">{dictation.title[t("es", "en")]}</h3>
      <p className="text-sm text-slate-600">{t("Escucha cada dato y escríbelo con números, el correo completo o la letra.", "Hear each detail and write it as numbers, the full email or the letter.")}</p>
      <ol className="space-y-3">
        {dictation.items.map((item, i) => {
          const ok = clean(typed[i] || "") === clean(item.answer);
          return (
            <li key={item.label} className="flex flex-wrap items-center gap-3">
              <span lang="en" className="w-16 text-sm font-semibold text-ink">{item.label}</span>
              <SpeakButton text={item.say} title={t(`Escuchar: ${item.label}`, `Hear: ${item.label}`)} />
              <input type="text" value={typed[i] || ""} onChange={(e) => setTyped((v) => ({ ...v, [i]: e.target.value }))} className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white p-2 text-base" aria-label={item.label} />
              {checked && <span className={ok ? "text-sm font-semibold text-emerald-800" : "text-sm font-semibold text-red-700"}>{ok ? "✓" : item.answer}</span>}
            </li>
          );
        })}
      </ol>
      <button type="button" onClick={() => setChecked(true)} className={`${OPTION} border-teal-700 text-teal-800`}>{t("Comprobar", "Check")}</button>
    </div>
  );
}

// A short message heard twice with the text hidden, then two questions.
function Listening({ listening, t }) {
  const [showText, setShowText] = useState(false);
  const [shown, setShown] = useState({});
  return (
    <div className="space-y-3">
      <h3 className="text-base font-semibold text-ink">{t("Tu turno · Escucha dos veces", "Your turn · Listen twice")}</h3>
      <p className="text-sm text-slate-600">{t("Escucha el mensaje dos veces sin leerlo. Anota dos detalles.", "Listen to the message twice without reading it. Write down two details.")}</p>
      <div className="flex flex-wrap gap-2">
        <SpeakButton text={[listening.message, listening.message]} gap={1500} label={t("Escuchar dos veces", "Listen twice")} />
        <button type="button" onClick={() => setShowText((v) => !v)} aria-expanded={showText} className={`${OPTION} border-slate-300 text-ink`}>
          {showText ? t("Ocultar texto", "Hide text") : t("Ver texto", "Show text")}
        </button>
      </div>
      {showText && <p lang="en" className="rounded-lg bg-slate-50 p-3 text-base text-ink">{listening.message}</p>}
      <ol className="space-y-2">
        {listening.questions.map((question, i) => (
          <li key={question.q} className="flex flex-wrap items-center gap-3">
            <span lang="en" className="text-base text-ink">{question.q}</span>
            <SpeakButton text={question.q} title={t("Escuchar la pregunta", "Hear the question")} />
            <button type="button" onClick={() => setShown((s) => ({ ...s, [i]: !s[i] }))} aria-expanded={Boolean(shown[i])} className="text-sm font-semibold text-teal-800 underline">
              {shown[i] ? t("Ocultar respuesta", "Hide answer") : t("Ver respuesta", "Show answer")}
            </button>
            {shown[i] && <span lang="en" className="text-base font-semibold text-emerald-900">{question.a}</span>}
          </li>
        ))}
      </ol>
      <p className="text-sm text-slate-700">
        <span className="font-semibold">{t("En pareja", "With a partner")}: </span>
        {listening.pair}
      </p>
    </div>
  );
}

// Shown before Part A: the pictures and sounds of the lesson.
export function VisualIntro({ visual, t }) {
  if (!visual) return null;
  const { words, sound, alphabet, spelling, vowels, numbers } = visual;
  if (!words && !alphabet && !vowels && !numbers) return null;
  return (
    <section className={PANEL} aria-labelledby="visual-intro">
      <h2 id="visual-intro" className="text-lg font-semibold text-ink">{t("Mira y escucha", "Look and listen")}</h2>
      {alphabet && <Alphabet cards={alphabet} t={t} />}
      {words && <WordCards words={words} t={t} />}
      {sound && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl bg-amber-50 p-4">
          <span className="text-sm font-semibold text-ink">{t("Pronunciación", "Pronunciation")}:</span>
          <SpeakButton text={sound.word} label={sound.word} />
          <span className="text-sm text-slate-700">{sound.tip}</span>
        </div>
      )}
      {spelling && <Spelling rows={spelling} t={t} />}
      {vowels && <Vowels pairs={vowels} t={t} />}
      {numbers && <Numbers numbers={numbers} t={t} />}
    </section>
  );
}

// Shown after Part B: practice with the pictures. Not scored.
export function VisualPractice({ visual, t }) {
  if (!visual?.challenge && !visual?.dictation && !visual?.listening) return null;
  return (
    <section className={PANEL} aria-labelledby="visual-practice">
      <h2 id="visual-practice" className="text-lg font-semibold text-ink">{t("Práctica con imágenes", "Picture practice")}</h2>
      <p className="text-sm text-slate-600">{t("Esta práctica no suma puntos. Úsala para preparar los ejercicios.", "This practice is not scored. Use it to get ready for the exercises.")}</p>
      {visual.challenge && <Challenge challenge={visual.challenge} words={visual.words} t={t} />}
      {visual.dictation && <Dictation dictation={visual.dictation} t={t} />}
      {visual.listening && <Listening listening={visual.listening} t={t} />}
    </section>
  );
}

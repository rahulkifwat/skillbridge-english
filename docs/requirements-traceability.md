# Phase 2 · Requirements traceability (PDF → new project)

Date: 2026-12-09. Project: `D:\gauravsir\skillbridge-english-academy` (Next.js 16.2.10, React 19.2.4, Tailwind 4).

## Status key

| Status | Meaning |
|---|---|
| IMPLEMENTED | Built and checked in this pass (route, content, behaviour as stated) |
| PARTIAL | Part is built; the rest is named in the row |
| NOT IMPLEMENTED | Required by the PDF; not built. Reason given |
| BLOCKED | Needs an asset, decision or service the PDF does not provide. Owner action named |
| RESTRICTED | Instructor, answer or evaluation material. Excluded by design, never published |
| PENDING | Content exists, but approval or the source text is missing |

## Verification performed in this pass

- `npx eslint .` → exit 0.
- `npx next build` → exit 0; 16 routes (15 pages plus not-found).
- `next start -p 3101` (the new project's own server; stopped by exact PID afterwards).
- HTTP status for all 15 routes in ES and EN (cookie `sbea_locale`) → 200; unknown route → 404.
- Key PDF strings found in served HTML in both locales (price, 24 units, 192 lessons / 576 classes, placement steps, payment methods, contact topics, privacy references, letter table).
- `html lang` follows the locale cookie.
- Horizontal overflow check at 1280, 768 and 390 px → no overflow on any route.
- Keyboard and interaction checks (headless browser):
  - Mobile menu (390 px): Enter opens; Escape closes and returns focus to the menu button.
  - Contact form: empty submit → 4 messages, focus on name field.
  - Contact form with valid input → generic error; focus stays on the submit button (after a fix; before the fix, focus was lost).
  - Partner form: empty submit → 5 messages, focus on institution; group size 0 → message and focus on group size.
  - Language switch (ES ↔ EN): `lang` and page heading change.

**Not verified in this pass:** screen reader output; visual design review on real devices; browser matrix beyond the headless browser; any real form submission (none is made, by design).

## Requirement-by-requirement

### A. Website copy (PDF pages 1–17, both documents)

| # | Requirement (PDF page) | Status | Where / how | Gap or owner action |
|---|---|---|---|---|
| A1 | Bilingual site, Spanish and English, switchable (p. 11) | IMPLEMENTED | `LanguageSwitcher`, cookie `sbea_locale`, server rendering in the chosen locale | Default locale is Spanish (the PDF is Spanish-first) |
| A2 | Home: headline, introduction, program facts, how to start, buttons (p. 02) | IMPLEMENTED | `src/app/page.jsx` | — |
| A3 | Home: director welcome video (3 min), separate player on Home (p. 02, 13, 15–16) | PARTIAL | Video slot with the script text (ES and EN) in a collapsible section | **BLOCKED:** no video file supplied. Owner: provide two recordings (ES and EN), captions and transcript |
| A4 | About Us: mission, approach, meet the director, button (p. 03) | IMPLEMENTED | `src/app/quienes-somos/page.jsx` | — |
| A5 | English program: 24 units, 8 lessons per unit, 3 classes per lesson, 192 lessons, 576 classes, C1 target (p. 04) | IMPLEMENTED | `src/app/programa/page.jsx` | — |
| A6 | Program: learning content description, progress assessment (p. 04) | IMPLEMENTED | Same page | — |
| A7 | Placement assessment: two steps, result, buttons (p. 05) | IMPLEMENTED (information and steps) | `src/app/evaluacion-de-ingreso/page.jsx` | See B1–B3 for the test itself |
| A8 | Placement screens: before you start, online test, conversation, result (p. 06) | IMPLEMENTED (as information) | `src/app/evaluacion-de-ingreso/pantallas/page.jsx` | Interactive screens not built (see B1–B3) |
| A9 | Pricing: COP 50.000 per month, month to month, what's included, payment methods, activation, avatars (p. 07) | IMPLEMENTED (display) | `src/app/mensualidad/page.jsx` | Payment itself is not built (see C1–C3) |
| A10 | FAQ: five questions and answers (p. 08) | IMPLEMENTED | `src/app/preguntas-frecuentes/page.jsx` | — |
| A11 | Contact: fields (name, email, topic, message), five topics, confirmation, error text (p. 09) | IMPLEMENTED; CONNECTED to existing backend `POST /api/contact` through the `/api` proxy | `src/app/contacto/page.jsx`, `ContactForm.jsx`, `next.config.mjs` | Validation verified through the proxy. Full success not sent (would write to the shared database). Mapping of topics to inquiry types and the subject value are not in the PDF; owner to confirm |
| A12 | My Space: sign-in screen (email, password), buttons (sign in, create account, forgot password), student menu (4 items) (p. 10) | PARTIAL (UI only) | `src/app/mi-espacio/page.jsx`; fields and buttons disabled | **BLOCKED:** account system not defined in the PDF. Owner: choose the account provider |
| A13 | Navigation: main menu (9 items), language switcher, footer (privacy notice, terms of use) (p. 11) | IMPLEMENTED | `Header.jsx`, `MobileNav.jsx`, `Footer.jsx` | Terms page text not supplied (see A18) |
| A14 | "Before launch" items: connect form to an official inbox; confirm enrollment, assessment and sign-in destinations; link approved policies; show submission confirmation when received (p. 11) | NOT IMPLEMENTED | — | **BLOCKED:** needs the official inbox and destinations from the owner |
| A15 | Partnerships: intro, benefits (3), button, form (institution, contact name and role, institutional email, group size) (p. 12) | IMPLEMENTED; endpoint added to backend (`POST /api/partners`, commit `e62a7a7`) | `src/app/convenios/page.jsx`, `PartnerForm.jsx`, backend `src/routes/partnerRoutes.js` | Validation and rate limit covered by backend tests (stubbed model). Backend on port 5000 restarted; route responds to invalid input (400). Valid success path not yet sent. Field labels are derived from the developer note on p. 12, not from copy text in the PDF |
| A16 | Free sample lesson (2 min), avatar pronunciation exercise, separate page (p. 13) | PARTIAL | `src/app/clase-de-muestra/page.jsx`: text and slot | **BLOCKED:** no media file. The 2-minute lesson content is not in the PDF; only the description is |
| A17 | Privacy and minors: notice text, guardian authorization text, policy link, legal references (p. 14) | PARTIAL | `src/app/privacidad/page.jsx` | **PENDING:** the policy text is not supplied (link shows "Policy text pending"). **NOT IMPLEMENTED:** guardian authorization step at registration (no registration exists). **BLOCKED** on legal approval of the policy (owner / legal adviser) |
| A18 | Terms of use (footer link; no text in the PDF) | PENDING | `src/app/terminos/page.jsx` states that the text is pending | **BLOCKED:** owner must provide approved text |
| A19 | Director welcome scripts, ES and EN, with timing (pp. 15–16) | IMPLEMENTED (as text) | Home page, collapsible transcript, both languages, timing kept | Video recording is A3 |
| A20 | Developer notes (pp. 06, 07, 11, 12, 13, 14) | NOT COPIED (by design) | Build instructions, not learner text | Each note is implemented as a requirement row here (see B, C, E) |

### B. Placement assessment (PDF pages 05–06)

| # | Requirement | Status | Notes |
|---|---|---|---|
| B1 | Online test: reading text, comprehension questions, samples of writing, listening and grammar, "Submit answers" | NOT IMPLEMENTED | **BLOCKED:** no test items, answer key, scoring or recommendation rules are in the PDF. Owner and content lead must supply them (same gap as the earlier D-03 decision) |
| B2 | Eight-minute live conversation with a teaching avatar about the same text; follow-up questions; repeat on request | NOT IMPLEMENTED | **BLOCKED:** avatar technology not chosen (earlier D-02). Owner decision |
| B3 | Results: pending status in My Space; recommended unit; "Go to my unit" | NOT IMPLEMENTED | Depends on payment (C2), account (A12) and scoring (B1) |
| B4 | Before you start: microphone and audio check | NOT IMPLEMENTED | Part of B2 |

### C. Pricing and payment (PDF page 07, developer note p. 07)

| # | Requirement | Status | Notes |
|---|---|---|---|
| C1 | Payment methods: PSE, Nequi, DaviPlata, Bancolombia transfer, debit and credit cards | PARTIAL | Methods are listed. **NOT IMPLEMENTED:** payment collection. **BLOCKED:** no provider chosen in the PDF; the developer note says "verify the enabled methods" before launch |
| C2 | Access activation after payment confirmed; placement unlocked in My Space | NOT IMPLEMENTED | **BLOCKED:** depends on C1 and A12 |
| C3 | Status of pending payments shown; access unlocked on confirmation (p. 07 developer note) | NOT IMPLEMENTED | Same as C2 |
| C4 | Price: COP 50.000 per month, no long-term commitment | IMPLEMENTED (display) | — |

**Conflict with the existing repo:** the existing English pages show a `$25` assessment CTA (see `assessment-pricing-investigation.md` in the existing repo). This project follows the PDF price. The two must not be reconciled silently; see the removal plan.

### D. Unit 1 (PDF pages 18–119)

| # | Requirement | PDF pages | Status | Notes |
|---|---|---|---|---|
| D1 | Notebook cover and unit title, level, goal, how to use the lesson | 18 | IMPLEMENTED | `src/app/unidad-1/page.jsx` |
| D2 | Lesson list with notebook pages (01–08) and "3 classes of 30 min" | 18, 19–51 | IMPLEMENTED | Titles from the PDF (Spanish and English) |
| D3 | Director's Unit 1 introduction (landing video, script) | 61–62 | PARTIAL | Slot with status; script not shown (see D4) |
| D4 | Lesson classes (class plans): on-screen instructions, voice scripts, production notes, reading, listening, grammar, writing, for lessons 1–8 | 19–51, 60–94 | NOT IMPLEMENTED | Large; needs video and audio assets and content approval. Earlier extraction in `content/english/unit-01/` covers the existing site, not this project. **The lesson-body text was not re-read in this pass** |
| D5 | Lesson routing: `/lessons/{01–08}/classes/{1–3}` and unit route `/learn/english/a1/unit-01` | 118 | NOT IMPLEMENTED | The project uses `/unidad-1`. **Route decision needed:** the earlier decision register (D-07) names the same conflict. Owner and engineering lead |
| D6 | Class schedule: video and activity blocks, minutes (class 1: 3 + 3 + 8 + 10 min video and activities; class 3: scenario prep 5, spoken simulation 10, written confirmation, lesson check 8) | 118 | NOT IMPLEMENTED | Needs the class player and the content (D4) |
| D7 | Unlock classes in order after required submissions are saved; review completed classes; attempt number; latest route | 118 | NOT IMPLEMENTED | **BLOCKED:** needs backend persistence and accounts |
| D8 | Reference letters table: 26 letters, IPA as printed, spelling code words, zed alternate, source note | 114 | IMPLEMENTED | `src/app/unidad-1/letras/page.jsx`. **Publication gate:** the content approval record for letter IPA values is blank in the earlier checklist; the page shows the values as printed in the PDF. The owner must confirm before publishing |
| D9 | Reference audio: letter names and code words, EN-US, separate clips | 108–111 | NOT IMPLEMENTED | **BLOCKED:** audio files not supplied. Page shows "Reference audio pending" |
| D10 | Recording and pronunciation QA (isolated letter clips, separate zee and zed) | 100–107, 119 | NOT IMPLEMENTED | Production specification. **BLOCKED:** needs a qualified speaker and recordings |
| D11 | Accessibility of players: captions, transcript, pause, replay, volume, playback speed; keyboard operation of matching and ordering games | 119 | NOT IMPLEMENTED | No player or games exist yet |
| D12 | Unit evaluation: learner form (12 items: listening, reading, grammar, writing) | 115 | NOT PUBLISHED | Classified as unit evaluation (the section header is "UNIT EVALUATION / LEARNER FORM"). **Decision needed:** the earlier pipeline treated p. 115 as learner-visible; the PDF places it in the evaluation section. Owner and academic lead must decide |
| D13 | Unit evaluation: speaking role-play (reception desk) | 116 | RESTRICTED | Contains evaluator prompts and delivery modes |
| D14 | Restricted material: instructor lesson pages, speaking instructor scripts, recording pages with answer-bearing audio, unit-evaluation pages and the answer material | 53–59, 95–99, 100–107, 112–113, 117 | RESTRICTED | Never published. The leak check of this project is in E2 |
| D15 | Review page "Prepárate para la evaluación" | 52 | NOT PUBLISHED | Learner-facing review that prepares for the evaluation. **Decision needed** (same question as D12) |
| D16 | Continuation pages for the unit evaluation | 118–119 | See D5 and D10 | These are developer specifications, not evaluation content |

### E. Quality, safety and project requirements

| # | Requirement | Status | Notes |
|---|---|---|---|
| E1 | Responsive: desktop, tablet, mobile | IMPLEMENTED and checked for overflow | 1280, 768 and 390 px: no horizontal overflow on 15 routes. Visual review on devices not done |
| E2 | No restricted material in the new project | PASS (text check) | Restricted pages were not used as a source. The restricted-fingerprint check (64 fingerprints, 38 files, text only) found 0 matches. Docs were reworded to remove matches before the final scan. This result predates the `/api` contact change (ContactForm, copy, next.config). A rerun is not possible now: the restricted source and checker were removed from the existing repo in Phase 3 |
| E3 | No placeholder content where the PDF gives content | IMPLEMENTED with the exceptions above | Empty media slots show the status and the script text, not fake players |
| E4 | No silent skips | This file | Each PDF requirement has a row above |
| E5 | Forms do not send until an endpoint exists | IMPLEMENTED | `src/lib/api.js` rejects with NOT_CONNECTED when `NEXT_PUBLIC_API_URL` is empty. With `/api` set, the contact form sends to the existing backend; partners has no endpoint and fails with the form's error text |
| E6 | Keyboard and accessibility | PARTIAL | Focus rings, skip link, labelled fields, error messages with focus management, menu Escape. Screen reader and full keyboard walk of every page not done |
| E7 | Security | NOT VERIFIED | No secrets in the project; `.env.example` has `NEXT_PUBLIC_API_URL` empty. A secret-pattern scan (database URLs with credentials, API keys, private keys, JWT-like tokens) of the project files found 0 matches. `npm install` reported audit findings (not reviewed in this pass) |

## Copy that is not in the PDF (added by this project)

These strings were written for the UI where the PDF gives none. They need approval before publication.

| Location | Text (Spanish / English) | Basis |
|---|---|---|
| Skip link | "Ir al contenido" / "Skip to content" | Accessibility; not in PDF |
| Pending notices | "Video pendiente de publicación" / "Video not yet published"; "El archivo aún no está disponible…" / "The file is not available yet…" | Status text |
| My Space | "El ingreso a la cuenta todavía no está conectado…" / "Sign-in is not connected yet…" | Status text |
| Contact and partner | Validation messages (for example "Escribe tu nombre completo.") | PDF gives only the success and error messages |
| Partner fields | Labels for institution, contact name, contact role, institutional email, group size | Derived from the developer note on p. 12 |
| Unit 1 | "Lección", "Página del cuaderno", "3 clases de 30 min" | Derived from the PDF's labels |
| Letter table | Column labels, "Audio de referencia pendiente" | Status text |
| Privacy | "Texto de la política pendiente" | Status text |
| Routes | Spanish URL slugs (`/quienes-somos`, `/programa`, `/evaluacion-de-ingreso`, `/mensualidad`, `/preguntas-frecuentes`, `/contacto`, `/mi-espacio`, `/convenios`, `/clase-de-muestra`, `/privacidad`, `/terminos`, `/unidad-1`) | The PDF gives labels, not URLs |
| Director script | Transcripts are reproduced from the PDF; the visible heading "Director's welcome script (text)" is added | Heading is new |

## Open decisions for the owner

1. Price and pricing copy: confirm COP 50,000 (PDF) replaces the existing `$25` copy on the existing site.
2. Payment provider and flow for PSE, Nequi, DaviPlata, Bancolombia and cards (C1–C3).
3. Confirm the partner success path with one real request (A15); confirm contact topic-to-inquiry-type mapping and subject value (A11).
4. Account system for My Space (A12).
5. Placement test: items, answer key, scoring, recommendation rules (B1).
6. Avatar technology for the conversations (B2).
7. Video and audio assets: director welcome (ES and EN), sample lesson, Unit 1 videos, reference audio (A3, A16, D3, D4, D9).
8. Approved policy text and terms of use (A17, A18). Guardian authorization step (A17).
9. Unit route: `/unidad-1` (this project) or `/learn/english/a1/unit-01` (PDF developer note, p. 118) (D5).
10. Unit evaluation and review pages (D12, D15): publish or keep restricted.
11. Letter IPA approval before publishing the letter table (D8).

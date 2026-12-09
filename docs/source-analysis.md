# Phase 1 · Analysis of the existing Skill Bridge project and the two English Academy PDFs

Date: 2026-12-09. Scope: read-only analysis. No file in the existing repository was changed in this phase.

## 1. Source documents (reviewed in full)

| Document | Location | Size | Pages | SHA-256 (first 16 hex) | Content |
|---|---|---|---|---|---|
| Skillbridge English Academy · Sitio web y Unidad 1 (Website and Unit 1) | `C:\Users\admin\Downloads\Skillbridge_English_Academy_Website_and_Unit_01.pdf` | 457,273 bytes | 119 | 419dd37f7e3a5cd3 | Website copy (pp. 1–17), Unit 1 learner and instructor material (pp. 18–119) |
| Skillbridge English Academy · Contenido web bilingüe (Sitio web completo) | `C:\Users\admin\Downloads\Skillbridge_English_Academy_Sitio_Web_Completo_ES_EN.pdf` | 107,522 bytes | 16 | f8cf1887427030f1 | Same website copy as pp. 1–17 of the first document, Spanish and English |

Both were extracted with PyMuPDF (UTF-8). The first document's pages 1–17 match the second document; the second is the copy-only version.

**Reading depth (stated plainly):** the 16-page copy document was read in full. In the 119-page document, pages 1–18, 52–59, 95–99, 100–119 were read in full or in their relevant parts (headers and text). Pages 19–51 and 60–94 (lesson class plans and learner lesson pages, which repeat the same structure) were checked by page headers and by sampling representative pages (19, 52, 61, 63, 95). Their line-level content was **not** re-read in this pass. The existing extraction (`content/english/unit-01/`, validated in the earlier QA pass) covers that content for the existing site. Treat the lesson-body content as **not yet re-verified** against the PDF in this new project.

### 1.1 Page map of "Website and Unit 1"

| Pages | Section | Audience | Treatment in the new project |
|---|---|---|---|
| 1–17 | Website copy (Home, About, Program, Placement, screens, pricing, FAQ, contact, My Space, navigation, partnerships, sample lesson, privacy, director welcome ES/EN) | Learner / visitor | **Implemented** (see traceability) |
| 18 | Notebook cover and unit index (lessons 01–08 with notebook pages) | Learner | Implemented (Unit 1 page) |
| 19–51 | Lesson class plans, "LECCIÓN nn / CLASE n / 30 MIN" (on-screen instructions, voice scripts, production notes) | Mixed: learner text, video scripts, production notes | **Not implemented** (lesson pages). Listed as a gap |
| 52 | "UNIDAD 1 / REPASO · Prepárate para la evaluación" (review page) | Learner-facing review, refers to the evaluation | **Not published in this pass.** Needs a content decision (see §4) |
| 53–59 | "INSTRUCTOR" lesson pages and practice support (dictation and extension keys) | Instructor | **Restricted. Not published** |
| 60–94 | Learner course pages for each lesson (reading, listening, grammar, writing) with video scripts and production notes | Mixed | **Not implemented.** Video and audio assets are missing; content approval is pending |
| 95–99 | "SPEAKING / LESSON nn · Class instructor script" | Instructor | **Restricted. Not published** |
| 100–107 | "RECORDING AND SIMULATION" (audio clips, answer-bearing audio, speaking turns) | Production / instructor | **Restricted. Not published** |
| 108–111 | "REFERENCE AUDIO / EN-US" (letter names and code words, separate recordings) | Production | **Not implemented** (audio files not provided) |
| 112–113 | Restricted unit-evaluation pages (the header is marked restricted) | Restricted | **Restricted. Not published** |
| 114 | Letter table: 26 letters, IPA as printed, spelling code words; zed alternate | Learner reference | **Implemented** as printed (publication gate: content approval, see §4) |
| 115 | "UNIT EVALUATION / LEARNER FORM" (12 items: listening, reading, grammar, writing) | Learner form, but part of the unit evaluation | **Not published in this pass.** Needs a decision (see §4) |
| 116 | Unit-evaluation speaking page: a learner role card plus evaluator guidance and delivery notes | Mixed: learner role card and evaluator guidance | **Restricted. Not published** (contains evaluator guidance) |
| 117 | Restricted answer-key page for the unit evaluation | Restricted | **Restricted. Never published** |
| 118 | "IMPLEMENTATION / LEARNER EXPERIENCE · Routes, progression and scoring" (printed page 04): unit route `/learn/english/a1/unit-01`, lesson routing `/lessons/{01–08}/classes/{1–3}`, class schedules (Class 1: reading video 3 min, reading, listening video 3 min, listening check 8 min, speaking rehearsal 10 min; Grammar video 3 min, grammar practice 6 min, writing video 3 min, writing 8 min; Class 3: scenario prep 5 min, spoken simulation 10 min, written confirmation, lesson check 8 min), unlocking, persistence, review, attempts | **Developer specification.** Requirements, not learner text. **Not implemented** (needs progression, saved submissions and scoring, which depend on the backend) |
| 119 | "IMPLEMENTATION / PRODUCTION AND ACCEPTANCE · Media, accessibility and QA" (printed page 05): avatar recording, pronunciation QA, player and input (captions, transcript, pause, replay, volume, speed), keyboard operation of matching and ordering games | **Developer specification.** Requirements for production and QA. **Not implemented** (depends on media production and the player) |

### 1.2 Page map of the bilingual website copy (16 pages)

Pages: 01 cover · 02 Home · 03 About · 04 Program · 05 Placement · 06 Placement screens · 07 Pricing and payment · 08 FAQ · 09 Contact · 10 My Space · 11 Navigation and publishing · 12 Institutional partnerships · 13 Free sample lesson · 14 Privacy and minors · 15 Director welcome (Spanish script) · 16 Director welcome (English script).

Developer notes ("Para el desarrollador" / "Developer notes") appear on pages 6, 7, 12, 13, 14 and 11 ("Antes de publicar"). They are build instructions, not learner text, and were **not** copied into the site.

## 2. Existing Skill Bridge project: state and history

### 2.1 Repositories

| Location | Git | HEAD (at analysis time) | Notes |
|---|---|---|---|
| `D:\gauravsir\skill-bridge` (root) | **No** | — | Holds `content/english/`, `scripts/english/`, `docs/english-academy/`, `homepage-video.mp4`, `document/`, `About Us.doc`, `Contact Us.docx`, `devlog.txt`, `backend/`, `frontend/` |
| `frontend/` | Yes, branch `main` | `fdbc80f` "Update English Academy without homepage video" (2026-12-04) | Worktrees: `.worktrees/dashboard-foundation` (`b57faec`), `.worktrees/english-about-contact` (`39516da`, branch `feat/english-about-contact`) |
| `backend/` | Yes, branch (see git) | `e683b83` "update changes" (2026-12-04) | Contact and partner changes committed |

Status at analysis time: `frontend/` working tree clean. `backend/` working tree clean.

### 2.2 Files added for the two PDFs (committed in `frontend` at `fdbc80f`, not present at `3631f7c`)

| Path | Lines | Purpose |
|---|---|---|
| `src/app/(public)/english/layout.jsx` | 10 | English section layout (sub-navigation) |
| `src/app/(public)/english/page.jsx`, `about/page.jsx`, `faq/page.jsx`, `partners/page.jsx`, `pricing/page.jsx`, `privacy/page.jsx`, `program/page.jsx` | 10 each | Route wrappers |
| `src/app/(public)/english/placement/page.jsx`, `placement/steps/page.jsx` | 10 each | Placement routes |
| `src/app/(public)/english/unit-1/page.jsx`, `unit-1/letters/page.jsx` | 10 each | Unit 1 routes |
| `src/components/english/AssessmentScreens.jsx` | 128 | Placement screens |
| `src/components/english/EnglishPage.jsx` | 201 | Shared English page template |
| `src/components/english/EnglishSubNav.jsx` | 52 | English sub-navigation (file opened in the IDE) |
| `src/components/english/LetterReference.jsx` | 143 | Letter table |
| `src/components/english/PartnerForm.jsx` | 161 | Partner form |
| `src/components/english/Unit1Overview.jsx` | 156 | Unit 1 overview |
| `src/components/english/VideoPanel.jsx` | 36 | Video panel |
| `src/data/englishAcademy.js` | 675 | English copy (EN/ES), prices, routes |
| `src/data/englishCourse.js` | 227 | Unit 1 structure, letter codes, IPA rows |

### 2.3 Modified shared files (PDF-related changes)

| Path | Change | PDF-related? | Action needed later |
|---|---|---|---|
| `src/data/navigation.js` | `English Academy` nav href changed from `/academies` to `/english` | Yes | Restore the original href |
| `src/i18n/dictionaries/en.js`, `es.js` | Added `contact.form.rateLimited`, and four inquiry topics (`enrollment`, `placement_assessment`, `payments`, `account_access`) | Yes (topics from the PDF contact form; rate-limit text from English QA) | Remove the added keys |
| `src/app/(public)/contact/ContactForm.jsx` | Added four topics; in-flight guard; focus on first invalid field; rate-limit message; server text no longer shown | Yes (English QA changes applied to the shared contact form) | Restore the `3631f7c` version |
| `.gitignore` (frontend) | Added `public/media/english/homepage-video.mp4` | Yes | Remove the line |
| Logs committed: `devserver-2003.log`, `devserver-2003.err.log`, `prodserver-2004.log`, `prodserver-2004.err.log` | Generated files | No, but accidental in the PDF commit | Remove from the index and ignore |

### 2.4 Modified shared backend files (PDF-related, committed at `e683b83`)

| Path | Change |
|---|---|
| `src/controllers/contactController.js` | Accepts `contactRole` and `groupSize` |
| `src/models/contactModel.js` | Stores and returns `contactRole` and `groupSize` |
| `src/models/schemas.js` | Adds inquiry types `enrollment`, `placement_assessment`, `payments`, `account_access`; adds `contactRole`, `groupSize` to the schema |
| `src/routes/contactRoutes.js` | Adds validators for the new fields |
| `test/contactPartner.test.js` (new) | Tests for the partner fields |

These are **shared** contact API and schema changes. They change what the general contact endpoint accepts.

### 2.5 Root-level PDF material (not in any Git repository)

| Path | Content | Restriction |
|---|---|---|
| `content/english/unit-01/` | Extracted lessons, letters, validator input, restricted folder `restricted/` | `restricted/` must never be published |
| `scripts/english/` | Extraction, validator, leak checker, tests | Internal tooling |
| `docs/english-academy/` | QA reports, tracker, decision register, letter checklist | Internal |
| `homepage-video.mp4` (root, 121,819,539 bytes) | Duplicate of the homepage video | Large binary |
| `frontend/public/media/english/homepage-video.mp4` (121,819,539 bytes, untracked) | Homepage video served by the frontend | Large binary |

### 2.6 Git worktree

`frontend/.worktrees/english-about-contact` on branch `feat/english-about-contact` (`39516da`). This worktree is PDF-related and should be reviewed before removal.

## 3. Files that existed before the PDF work (must be preserved)

| Path | First commit | Why it must stay |
|---|---|---|
| `frontend/public/SKILLS.doc` | `55245a4` (2026-08-14) | Pre-existing internal document (not PDF-related). Its D-12 status is a separate owner decision |
| `frontend/public/UI design/*.docx` (4 files) | `55245a4` (2026-08-14) | Same as above |
| All Spanish Academy code (`src/app/(app)/spanish/`, `src/components/spanish/`, `backend` Spanish routes) | pre-PDF | Not touched by the PDF work |
| Dashboard, auth, portal, admin routes | pre-PDF | Not touched by the PDF work |
| `frontend/src/components/layout/Navbar.jsx`, `frontend/src/app/(public)/layout.jsx` | pre-PDF | Shared shell; the PDF work did not change them |
| `frontend/src/context/LanguageContext.jsx`, `src/i18n/` (except the two added keys) | pre-PDF | Shared i18n |

Note: "recently modified" is not the same as "PDF-related". The `SKILLS.doc` and `UI design` files show as tracked and long-standing even though they were discussed in the same QA reports.

## 4. Overlapping functionality and shared components

| Shared component | Overlap with the PDF work | Risk if changed |
|---|---|---|
| `Navbar.jsx` (header) | English nav entry, `$25` header CTA routing to `/spanish/assessment` for students (see the pricing investigation) | High: every public page |
| `(public)/layout.jsx` | Wraps English pages | High |
| `ContactForm.jsx` and `contactController.js` / `contactModel.js` / `schemas.js` | PDF contact topics, partner fields | High: general contact form and API |
| `LanguageContext.jsx` and `src/i18n/dictionaries/*` | English keys added | Medium |
| `navigation.js` | English nav href | Medium |
| Stripe and Spanish checkout | The header CTA can route English-surface students into the Spanish Stripe checkout | High: payments |

## 5. Conflicts between the PDF and the existing English code

| Topic | Existing code | PDF | Decision in the new project |
|---|---|---|---|
| Monthly price | `$25` assessment CTA (header) and English "Start assessment" routes to `/contact` | "COP 50.000 al mes" (COP 50,000 per month), 24 units | **Follow the PDF.** Price shown as COP 50,000 per month |
| Payment methods | No English payment path | PSE, Nequi, DaviPlata, Bancolombia transfer, debit and credit cards | Listed on the pricing page; **payment is not implemented** (no provider or flow in the PDF) |
| Placement | Four assessment screens with "not yet available" text | Online test and 8-minute avatar conversation, with pending status in My Space | Screens and text implemented; **the test itself is not built** (no items, scoring or rules in the PDF) |
| Contact topics | Added topics (QA change) | Enrollment, placement, payments, account access, other | Implemented as in the PDF |
| Home video | Served from `public/media` (121 MB) | Director welcome, 3 min, separate ES and EN recordings | Video slot with script text. **No media file in this project** |
| Letter IPA | Source values hidden for D, G and R on the existing site | PDF page 114 gives all 26 values | New project shows the PDF values as printed. The content approval record is still blank (see the letter checklist in the existing repo) |

## 6. Assets and dependencies

- **Dependencies in the existing frontend:** Next.js 16.2.10, React 19.2.4, Tailwind 4, `react-icons`, `@stripe/stripe-js` (not used by English pages), ESLint 9.
- **New project dependencies:** Next.js 16.2.10, React 19.2.4, `react-icons`, Tailwind 4, ESLint 9. `npm install` reported audit findings; they were not fixed in this pass (see §8).
- **Media:** no video or audio files for the PDFs were supplied to the new project. The existing `homepage-video.mp4` is not copied.

## 7. Items the PDFs do not define (flagged, not invented)

- Endpoints and request format for the contact and partner forms.
- Sign-in and account system for My Space.
- Payment provider, checkout flow and activation logic.
- Placement test items, answer key and scoring rules.
- Speaking avatar technology (live avatar or prerecorded turns).
- Terms of use text and the approved Personal Data Processing Policy.
- Director welcome video and free sample lesson video files.
- Route URLs (the PDF gives labels, not paths). Spanish slugs were chosen for the new project.
- Spanish and English wording for UI elements the PDF does not give (validation messages, pending notices, partner field labels, letter-table labels). These are marked in the requirements traceability file.

## 8. Audit note

`npm install` in the new project reported audit findings. These were not reviewed or fixed in this pass.

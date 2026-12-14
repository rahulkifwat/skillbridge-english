# SkillBridge English Academy

Standalone Next.js site for the English Academy, built from the two English Academy PDFs. It is independent of the main Skill Bridge repository.

## Requirements

- Node.js 20 or newer
- npm

## Run

```bash
npm install
npm run dev      # http://localhost:3100
```

Production build and run:

```bash
npm run build
npm run start    # http://localhost:3101
```

Lint:

```bash
npm run lint
```

`npm test` runs `node --test src/lib/*.test.js`. No test files exist yet, so it currently runs zero tests.

## Environment

Copy `.env.example` to `.env.local` and set:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Base path the forms call. Set to `/api` to use the SkillBridge backend through this site. Empty means nothing is sent. |
| `BACKEND_URL` | Origin of the SkillBridge backend that `/api/*` is forwarded to (server-side only, default `http://localhost:5000`). |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Digits only, country code first (for example `573001234567`). Enables the "Chat on WhatsApp" button on the contact page. Empty shows the button as pending. |

The website upgrade specification is tracked item by item in `docs/upgrade-spec-status.md`, including what is pending an asset, a decision, or Spanish approval.

`next.config.mjs` forwards `/api/*` to `BACKEND_URL/api/*`, so the browser never calls the backend directly and the backend's CORS list is not used. `.env.local` (not committed) holds the local values.

Connection status:
- Contact form → `POST /api/contact` on the existing backend. Validation was checked through the proxy (the backend's required fields are `name`, `email`, `subject`, `message`). A full successful submission was not sent, because it would write a record to the shared database.
- Partner form → `POST /api/partners`. The route was added to the backend (commit `e62a7a7`, stored in the contact inbox as `partner`). The backend on port 5000 was restarted and the route responds (invalid input returns 400 with field errors). A valid partner request has not been sent, to avoid writing a test record to the shared database.

## Structure

- `src/app/` – App Router pages (Spanish paths by default, English under the same pages through the language switch).
- `src/components/layout/` – header, mobile menu, language switcher, footer.
- `src/components/forms/` – contact and partner forms (validation, focus management, generic errors).
- `src/components/ui/` – shared primitives (containers, headings, cards, steps, pending media slot).
- `src/content/copy.js` – all visible copy in Spanish (`es`) and English (`en`), taken from the PDFs.
- `src/lib/` – locale cookie handling (`sbea_locale`, default `es`) and the form API helper.
- `docs/source-analysis.md` – Phase 1 analysis of both PDFs and the existing repository.
- `docs/requirements-traceability.md` – requirement-by-requirement status, verification, and open owner decisions.

## Restricted material

The PDFs contain restricted pages (instructor material, answer-bearing audio, unit-evaluation key and rubrics). They are not published on this site, and the docs describe them only by page range. The restricted-fingerprint scan was run against this project; see `docs/requirements-traceability.md` (E2) for the result.

## Pending before launch

These items are not defined by the PDFs or are missing as files. Each is tracked in `docs/requirements-traceability.md` under open owner decisions:

- Pricing: the PDF gives COP 50,000 for the monthly fee; the existing Skill Bridge repository shows $25 on the assessment control. Owner must confirm.
- Payment providers (PSE, Nequi, DaviPlata, Bancolombia, cards): no provider is named in the PDFs; not implemented.
- Send one real partner request to confirm the success path (not yet done, to avoid a test record in the shared database).
- Contact mapping: topics map to backend inquiry types (enrollment, placement, access → `student`; payments, other → `other`), and `subject` is the topic label. The PDF defines neither.
- Contact validation messages for name length and the 10-character message minimum are new copy, not from the PDF.
- My Space accounts: sign-in is a non-functional shell.
- Placement test items, scoring, and avatar technology.
- Media: the home page welcome video is `public/media/homepage-video.mp4` (not committed, because `/public/media/` is gitignored; copy it to each deployment). Identified by size and original name only; owner to confirm it is the director's video. It has no captions file. Still missing: Spanish and English welcome videos per language if separate, sample lesson video, Unit 1 videos, reference audio.
- Privacy policy and terms text (currently marked pending on the pages).
- Route naming decision (current routes are Spanish paths).
- Publication of unit-evaluation learner form and review page.
- IPA approval record for the letter table.

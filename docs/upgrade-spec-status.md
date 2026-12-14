# Website upgrade specification: status

Source: "SkillBridge English Academy — Website Upgrade Specification" (prepared by Gerardo Mosquera, Academic Director). Spanish text for items the spec gives only in English is a draft and needs owner approval.

Status key: DONE (built and checked in the browser-free route checks), DRAFT (built, Spanish text is a draft), PENDING ASSET (the slot is built; the file or photo is missing), DECISION (the spec conflicts with the existing source or is unclear).

## 1. Home

| Item | Status | Notes |
| --- | --- | --- |
| 3-slide rotating hero (5–6 s, arrows, dots) | DONE; DRAFT (ES) | 5.5 s rotation, arrows, dots, pause button. No rotation when the user prefers reduced motion. Slide 1 CTAs: Placement Assessment, Free Sample Lesson (2 min). Slide 2: Watch 2-Minute Sample Lesson. Slide 3: Institutional Partnerships. |
| Slide visuals | PENDING ASSET | Three photos or illustrations are not supplied. Each slot names the visual the spec asks for. |
| Fix "COP 90,000" typo | DONE | No "COP 90" text exists in the site; all tuition shows COP 50.000 / COP 50,000. |
| Compressed EN and ES director videos (~19 MB each) | PENDING ASSET; DECISION | One file is wired: `public/media/homepage-video.mp4` (121 MB, not compressed). It is identified by size and original name only. The spec asks for two compressed files, one per language. The file's language is not known. |
| Free sample lesson (2 min) connected | PENDING ASSET | The sample lesson video is not supplied. |

## 2. Placement assessment

| Item | Status | Notes |
| --- | --- | --- |
| Approved fee and Unit 1 credit copy (EN and ES) | DONE | Quoted exactly as approved in the spec. |
| Direct beginner entry | DRAFT (ES) | |
| Split banner photo | PENDING ASSET | |
| Step cards above the fold | DONE | Steps follow the hero directly. |
| Microphone and quiet-space readiness note | DRAFT | The spec gives no text. The note reuses the existing screens text ("microphone and headphones"). Owner to approve. |
| Start Placement Assessment repeated below "Your recommendation" | DONE | |

## 3. About us

| Item | Status | Notes |
| --- | --- | --- |
| Director portrait beside "Meet the director" | PENDING ASSET | |
| Expanded director bio (US and Colombia formation, leadership) | PENDING ASSET; DECISION | The spec names the topics but gives no facts. The site shows a pending note rather than invented credentials. |
| Three value cards below "Our approach" | DONE; DRAFT (ES) | The spec gives titles only. Cards show titles, with no descriptions. |
| Dual bottom CTAs | DONE | |

## 4. Program

| Item | Status | Notes |
| --- | --- | --- |
| 4-stage roadmap (Units 1–6, 7–12, 13–18, 19–24) | DONE; DRAFT (ES stage names) | |
| "three studies of 10 minutes" → "three 10-minute practice activities" | DECISION | The phrase is not in this site. Unit 1 states "three classes of 30 minutes", which comes from the source PDF. Changing it changes a duration, so it was not applied. Owner to confirm. |
| Open Unit 1 as a clear action button | DONE | |
| Live AI avatar evaluations at unit milestones | DONE; DRAFT (ES) | |
| Enrollment and assessment CTA bar below Lesson 08 | DONE; DRAFT (ES) | Enroll Now goes to the contact form (enrollment topic). |

## 5. Pricing

| Item | Status | Notes |
| --- | --- | --- |
| Student photo | PENDING ASSET | |
| Payment method badges (PSE, Nequi, DaviPlata, Bancolombia transfer, cards) | DONE | Visual only. No payment provider is connected. |
| COP 50,000 per month, month to month, no enrollment fee | DONE; DRAFT (ES "Sin cuota de inscripción") | |
| Assessment and Unit 1 first-month credit rule | DONE | |
| Enroll Now and Start Placement Assessment buttons, top and bottom | DONE | Enroll Now goes to the contact form. Start Placement Assessment goes to My Space. |

## 6. FAQ and contact

| Item | Status | Notes |
| --- | --- | --- |
| Advisor image | PENDING ASSET | |
| Q&As in bordered accordions | DONE | Native `details` elements, so they work with the keyboard. |
| Q3 (no contracts, month to month) and Q4 (assessment credit) | DONE | Answers come from the spec. |
| Q1 (certificates) and Q2 (smartphone and computer) | PENDING ASSET; DECISION | Only the questions are in the spec. The answers show as pending. |
| Contact image on the left | PENDING ASSET | |
| Chat on WhatsApp (green) | PENDING ASSET | Built. It shows as pending until `NEXT_PUBLIC_WHATSAPP_NUMBER` is set. The number is not in the spec. |
| "We respond within 24 hours" | DONE; DRAFT (ES) | |
| Optional WhatsApp or phone field | DONE | The field is sent to the backend and stored there. |

## 7. My Space

| Item | Status | Notes |
| --- | --- | --- |
| Replace "Sign-in is not connected yet" with the credentials notice | DONE; DRAFT (ES) | |
| Student dashboard preview | PENDING ASSET | |
| Student menu links shown as locked | DONE | Each item shows a lock and the text "Locked until you sign in". |

## 8. Institutional partnerships

| Item | Status | Notes |
| --- | --- | --- |
| Split hero photo | PENDING ASSET | |
| Four benefit cards | DONE; DRAFT (ES) | |
| Download Institutional Brochure (PDF) button | PENDING ASSET | Shown as disabled until a PDF file is supplied. |
| WhatsApp or phone and City or municipality fields | DONE | Both are optional. The backend stores them. |

## Backend

- `POST /api/contact` accepts an optional `phone`.
- `POST /api/partners` accepts optional `phone` and `city`.
- Both are stored on the contact record. Backend tests pass (77 of 77). The partner endpoint was checked with invalid input only, so no test records were written to the shared database.

## Not checked

- Layouts at tablet and mobile widths, the carousel's timing, and the reduced-motion behaviour were not checked in a browser in this pass.
- Spanish text marked DRAFT needs approval.

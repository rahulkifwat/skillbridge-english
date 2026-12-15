# Free sample lesson: implementation status

Source of truth, as decided with the client:
- Structure and content: `SkillBridge_Sample_Lesson_Full_Spec.pdf` (four modules, about 21 minutes).
- Interactive behaviour of the three activities: `SkillBridge_Sample_Lesson_Interactive_Spec.pdf`.

## Modules

| Module | Minutes | Status | Notes |
| --- | --- | --- | --- |
| 01 Entrenamiento auditivo | 4 | Built | Master track: 10 vowel words, then the three trap groups, each word twice with a 2-second pause. Plays the speech fallback until the MP3 is supplied. |
| 02 Vocabulario visual interactivo | 4 | Built | Eight cards with the spec's phonetic notes. Clicking a card plays its word(s). Illustrations stand in for photos. |
| 03 Escucha y escribe | 5 | Built | The five dictation items and validation from the interactive spec, unchanged. Each word plays twice with a 2-second pause. |
| 04 Encuentra el mismo sonido y graba tu voz | 8 | Built | A: two sound-matching rounds, unchanged. B: six recording rows (five vowel pairs plus sport / yes / yellow), using MediaRecorder. Recordings stay in the browser. |

Total: 21 minutes, shown on the page.

## Pending assets (not fabricated)

- Maya & Leo HeyGen video (top of the page). The slot names it; no player is shown.
- Maya's model audio ("Escuchar a Maya", six rows). Shown as disabled with a pending note.
- Master track MP3 (Module 01).
- Word clips (Module 02 cards, Module 03 dictation, Module 04 sound-matching options). Until supplied, the browser's English voice plays. Each button says so.
- Real photos for the eight vocabulary cards. Illustrations are used for now.

## Replacing the speech fallback with real audio

Add one line to `CLIP_FILES` in `src/lib/sampleAudio.js` for each clip, keyed as follows:
- `master-track`: the Module 01 master track.
- `vocab-<card id>`: for example `vocab-apple`, `vocab-yes-yellow`.
- `dictation-<n>`: the five dictation items.
- `round-<n>-<option value>`: for example `round-1-name`.

No component code needs to change. The file plays when the key is registered.

## Discrepancies in the client specs

1. The interactive spec totals 17 minutes (5 + 6 + 6). The full spec totals 21 minutes. The full spec was used.
2. The full spec says "4 trampas" but lists three. Three are built.
3. The interactive spec gives activities 02 and 03 six minutes each. The full spec gives Module 04 eight minutes in total. The full spec's total was used.
4. The full spec's recording list includes sport / yes / yellow. The interactive spec's list does not. Both are included.
5. The model-audio button is "Escuchar a Maya" in one spec and "Modelo Maya" in the other. The first label is used.
6. The pause between words is "short" in one spec and 2 seconds in the other. The 2-second pause is used.

## Checks

- Lint: passes.
- Unit tests (`npm test`): cover the answer key, case-insensitive checks, score, the master sequence (32 steps, 2-second pauses), the three trap groups, the eight vocabulary cards, the six recording rows, the audio sequencer and fallback, and the microphone error mapping.
- Production build: passes.
- Browser checks (headless Chromium, local dev server), 390px and 1280px:
  - No console errors on load.
  - No horizontal overflow.
  - Dictation: 3 de 5 with the expected item colours and answers.
  - Sound matching: correct and incorrect feedback.
  - Master track and vocabulary cards: play the speech fallback, with the fallback label shown.
  - Recording: with a synthetic audio stream in place of a microphone, recording starts and stops and a playback control appears.
  - Headless Chromium has no microphone, so the "not supported" message is what it shows.

## Not verified

- Real microphone recording and permission prompts (only a synthetic stream was tested).
- Audio quality of the speech fallback on real devices, which varies by browser and operating system.
- Mobile Safari and other browsers beyond Chromium.
- Screen reader behaviour.

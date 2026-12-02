# Architecture

Goal: a clean code base where anyone reviewing a file can tell what it is for, and
where any new idea should live.

## The layers
Code is split by job. A file belongs to exactly one layer.

1. Content: words and data (`src/content/`). No code logic.
2. Tokens: colours, fonts, spacing (`src/styles/`).
3. UI: flat 2D pieces (`src/components/ui/`).
4. Scene: 3D objects (`src/components/scene/`).
5. Animations: scroll and motion logic (`src/animations/`).
6. Chapters: join scene, UI, content and animation for one story moment
   (`src/components/chapters/`).
7. App: routes that only list chapters (`src/app/`).

## Dependency rules
- Higher layers may use lower ones. Never the other way round.
- Scene and UI files never import from chapters or app.
- Scene files never contain page text. UI files never contain 3D code.
- Animation files never contain text or styling.
- Chapters do not contain raw animation maths. They call a timeline from animations.

## Folder map
- `src/app/`: layout.tsx, page.tsx, and one folder per extra page.
- `src/components/chapters/`: one file per chapter.
- `src/components/scene/`: one 3D object per file.
- `src/components/ui/`: Header, TicketButton, ScrollCue, TextCard, SoundToggle.
- `src/animations/`: one timeline per chapter, plus scrollEngine and easing.
- `src/hooks/`: useScrollProgress, useReducedMotion.
- `src/content/`: copy, events, links (the ticket link).
- `src/lib/`: device and performance helpers.
- `src/types/`: shared types.
- `src/styles/`: tokens.css, globals.css.
- `public/`: models, textures, images, fonts, audio.
- `docs/`: these notes.

## Where new work goes
- New story moment: chapter file, timeline file, one line in app/page.tsx.
- New 3D object: components/scene.
- New button, card or label: components/ui.
- New wording or event data: content.
- New motion behaviour: animations.
- New page: new folder in app.
- Used in two or more places: move to ui, hooks or lib.

## File rules
- One component per file, under about 150 lines.
- First line of every file says what it is for.
- Descriptive names, strict TypeScript, no magic numbers.

## Decision log
When a placement is unclear, decide it once and write it here with the date.
- 2026-12-02: `components/chapters/DevScrollCheck.tsx` is temporary, not a story chapter. It wires
  scroll progress to the debug readout and scroll cue. Delete it in Phase 3 when real chapters arrive.
- 2026-12-02: The scroll engine (`animations/scrollEngine.ts`) measures progress from the top of the
  page (0) to the maximum scroll (1). It does not use an element as the trigger, because `<html>` is
  `height: 100%` and would give a zero-length range.
- 2026-12-02: The 3D canvas is loaded browser-only through `components/scene/SceneCanvasLoader.tsx`
  (`next/dynamic` with `ssr: false`, which must live in a Client Component).

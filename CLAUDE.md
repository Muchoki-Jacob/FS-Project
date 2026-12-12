# Film Sunset Website

## What this project is
Film Sunset is an outdoor cinema brand. We host movie nights in open outdoor
spaces such as rooftops and gardens, under the sunset sky. This project is its
website, built as an interactive 3D experience instead of a normal flat 2D site.

## What the website is for
- Visitors and clients arrive and feel like they have walked into a place, not just
  opened a page. The 3D world and its animation are the point of the site.
- The look and feel is modelled on how Cavyfest works: one scroll-driven world where
  scrolling moves the camera through a journey.
- The main action is simple: get the link to buy a ticket.
- The animation must never get in the way. The visitor should always know where they
  are, what to do next, and how to reach the ticket link.

## Experience rules (clarity first)
- One idea per screen. Only one message on screen at a time.
- A visible Tickets button is always on screen, from the first moment to the last.
- Always show a scroll cue when the visitor has to scroll to continue.
- Offer a way to skip long transitions. Keep any ceremonial transition to 2 to 3 seconds.
- Text must stay readable over moving scenes (contrast panel or dimmed scene behind it).
- Keep browser zoom enabled.
- Respect prefers-reduced-motion with a simpler, calmer version.
- Provide a lighter fallback for weak phones. Cap pixel ratio at 2.

## Brand
- Mood: a calm, chilled garden picnic at golden hour. Sunset gold is the dominant colour, flower colours (rose, pink, poppy, lavender) are the accents, and soft garden green is for the ground. See docs/design.md.
- Colours, fonts and spacing live in src/styles/tokens.css so they can be changed in
  one place. Never hardcode a colour or font in a component.
- All wording and event data live in src/content/, never inside components.

## Reference site and concept
- Cavyfest (https://cavyfest.com/) is the structural reference, a live website to open and explore. See docs/reference-cavyfest.md.
- Take from it: a spatial metaphor, scroll as a camera, a restrained palette,
  tactile UI objects, an opening gate with one action.
- Do not copy its branding, copy, illustrations or exact scene design.
- Working idea: you arrive at an outdoor cinema as the sky turns golden, the screen
  lights up, then you choose your night and get your ticket link.
- The Gate chapter is built from two photographs: the gate, `public/images/gate-scene.png`, and
  the picnic ground behind its doors, `public/images/interior-scene.png`, standing in the same
  scene. Everything the visitor sees there comes from those images (no placeholder shapes or
  modelled geometry); the headline, brand text and plaques ("Come In", "Walk In") are drawn live. Later chapters may use
  placeholder 3D objects until their art is given.

## Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS
- React Three Fiber + drei for 3D
- GSAP ScrollTrigger for scroll animation

## Architecture
Goal: clean code that a new reviewer can read and understand quickly. Every file has
one job. Before writing code, decide where it belongs using the map below.

### Folder map
- `src/app/` : routes only. Thin files that assemble things. No logic.
  - `layout.tsx` : root layout, fonts, metadata.
  - `page.tsx` : the home experience. Only lists the chapters in order.
  - Extra pages (for example `events/page.tsx`) get their own folder, only when needed.
- `src/components/chapters/` : one file per story chapter (for example `GateChapter.tsx`,
  `ArrivalChapter.tsx`, `ScreenChapter.tsx`, `TicketsChapter.tsx`). A chapter combines
  scene pieces, a text card and its scroll range. Chapters hold no raw animation maths.
- `src/components/scene/` : 3D objects only, one object per file (`CinemaScreen.tsx`,
  `Sky.tsx`, `Ground.tsx`). The gate photograph is drawn by `GateStage.tsx` (its own layer
  and camera) and its layers (`GroundsPlate`, `GateBackdrop`, `GateDoorLayer`).
  No page text and no scroll logic.
  Moving objects get their motion as a prop built in `animations/` (see docs/architecture.md).
- `src/components/ui/` : flat 2D interface pieces (`Header.tsx`, `TicketButton.tsx`,
  `ScrollCue.tsx`, `TextCard.tsx`, `QuietButton.tsx`, `PlaqueButton.tsx`, `SceneHeadline.tsx`,
  `ImageFrame.tsx` and `ImageAnchor.tsx` for placing things on spots in a fitted picture,
  `BackdropImage.tsx`, `BrandReveal.tsx`). Reusable and content-free.
- `src/animations/` : all scroll and motion logic. One file per chapter timeline
  (`gateTimeline.ts`) plus shared helpers (`scrollEngine.ts`, `easing.ts`). Shader motion
  lives here too (`gateWind.ts` and its GLSL in `windShaderChunk.ts`).
- `src/hooks/` : custom React hooks (`useScrollProgress.ts`, `useReducedMotion.ts`,
  `useViewportSize.ts`, `useWebGLSupport.ts`, `usePageVisible.ts`, `useScrollLock.ts`,
  `useGateSequence.ts` for the gate's steps).
- `src/content/` : all words and data, separate from code (`copy.ts`, `events.ts`,
  `links.ts` for the ticket link, `gateScene.ts` for the gate image and everything measured
  from it, `gateSequence.ts` for every gate timing, `gateWind.ts` for the wind regions, numbers
  and mask debug flag).
- `src/lib/` : small pure helpers (`device.ts`, `webgl.ts`, `imageFit.ts`, `imageGeometry.ts`,
  `shaderColour.ts`, `gateCameraPath.ts`).
- `src/types/` : shared TypeScript types.
- `src/styles/` : `tokens.css` (colours, fonts, spacing) and `globals.css`.
- `public/` : assets, split into `models/`, `textures/`, `images/`, `fonts/`, `audio/`.
- `docs/` : project notes (see Read first).

### Where new work goes
- A new scene or moment in the story: new file in `components/chapters/`, new
  timeline in `animations/`, and a line added to `app/page.tsx`.
- A new 3D object: new file in `components/scene/`. Reuse an existing one if it fits.
- A new button, card or label: `components/ui/`.
- New wording or event data: `content/`. Never inside a component.
- New scroll or motion behaviour: `animations/`. Never inside a scene or ui file.
- A new page: new folder in `app/`. Do not squeeze it into the home page.
- Something used in two or more places: move it to `ui/`, `hooks/` or `lib/`.
- Unsure where something belongs: ask before creating files, and record the decision
  in docs/architecture.md.

## Code rules
- One component per file. Keep files under about 150 lines. Split when bigger.
- Every file starts with a one-line comment saying what it is for.
- Names say what a thing is: `TicketButton`, `gateTimeline`, `useScrollProgress`.
- TypeScript strict. No `any`. Props are typed.
- No magic numbers. Name them as constants at the top of the file or in tokens.
- Comments explain why, not what.

## Commands
- `npm run dev` : start locally
- `npm run build` : production build
- `npm run lint` : check code

## Keeping docs up to date
- After any change that affects structure, stack, design or decisions, update this
  file and the matching file in docs/ before finishing the task.
- Tick off finished items in docs/roadmap.md.
- Record placement decisions in the Decisions section of docs/architecture.md, with the date.
- If a new folder, file type or rule is introduced, add it to the folder map above.
- At the end of every task, say which docs were updated, or say none needed updating.
- Never leave code and docs disagreeing.

## Read first
Before a big task, read: docs/architecture.md, docs/design.md, docs/animations.md,
docs/features.md, docs/roadmap.md, docs/reference-cavyfest.md.
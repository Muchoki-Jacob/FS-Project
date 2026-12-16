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
- A visible Tickets button is always on screen, from the first moment to the last. (Paused for now, on
  request, 2026-12-12: the header shows only the logo. `TicketButton` and the ticket link are kept for its return.)
- Always show a scroll cue when the visitor has to scroll to continue.
- Offer a way to skip long transitions. Keep any ceremonial transition to 2 to 3 seconds.
- Text must stay readable over moving scenes (contrast panel or dimmed scene behind it).
- Keep browser zoom enabled.
- Respect prefers-reduced-motion with a simpler, calmer version.
- Provide a lighter fallback for weak phones. Cap pixel ratio at 2.

## Brand
- Mood: a calm, chilled garden picnic at golden hour. Sunset gold is the dominant colour, flower colours (rose, pink, poppy, lavender) are the accents, and soft garden green is for the ground. See docs/design.md.
- Style (on request, 2026-12-13): everything built or animated follows the pictures in `docs/style-references/`.
  Take the sunset sky from the rooftop sunset, the calm lake and valley from the swans, the flowers and garden
  details from the ducks with bags, the stone and moss from the gate's mossy wall, and the soft pastel, warm light
  from the duckling and chickens. The feel is storybook animation that looks almost real, never cartoon or
  toy-like shapes. The pictures are for reference only and are never shipped. See docs/design.md, Style references.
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
- The Gate chapter (the landing) is built from two final pictures of one scene, never redrawn or
  recoloured: `public/images/landing/gate-closed.png` (the round gate, doors closed) and
  `public/images/landing/garden-open.png` (the same gate from closer in, doors open onto the garden).
  garden-open was replaced on request (2026-12-13) by a sharper 3072 x 2048 version with no doors painted
  in its opening (the swinging halves are the only doors); both pictures are served as delivered. On
  request (2026-12-13) the near-white light painted along the closed doors' seam is softened on screen by
  a wood-coloured overlay on each door half (`seamGlow` in `content/gateScene.ts`); the file is untouched.
  It must feel like one camera in one scene: no crossfade, cut, flash or slide between the pictures.
  Everything the visitor sees there comes from those images (no placeholder shapes or modelled
  geometry); the headline, brand text and plaques ("Karibu ndani", "Walk In") are drawn live. The walk-in
  (after "Walk In", on request 2026-12-16) is one continuous take, 6 seconds (`WALK_IN_SECONDS`), in the same place:
  the landing itself keeps moving as the camera (its whole layer, moved by translate3d and scale only). It walks
  through the gap between the open doors until the wall and doors are out of frame on every side (only then are they
  hidden, which shows nothing), turns across garden-open's lawn toward its blurred tents as dusk settles, and comes in
  close to them. As it nears them, `public/tour/02-tents-dusk.jpg` (the same tent row seen close up) comes sharp
  laid exactly over garden-open's blurred tents, so it reads as the camera's focus coming in, not a new picture. It
  stops at the tents with "Karibu ndani" and Continue. No jump, cut or flash, and the walk only moves forward (no
  sway, shake or bounce). The sun setting itself is to come (on request). Pictures are never edited; the dusk is
  see-through colour layers on screen. `01-gate-cutout.webp`, `01-gate.jpg`, `03-tunnel.jpg` and
  `prototype-reference.html` in `public/tour/` are not used. Continue calls `onWalkInComplete`
  (`animations/walkInComplete.ts`), the one hook for the next step, which is not built yet. Later chapters may use placeholder 3D objects until their art is given.

## Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS
- React Three Fiber + drei for 3D (installed; nothing uses it at the moment)
- GSAP ScrollTrigger for scroll animation

## Architecture
Goal: clean code that a new reviewer can read and understand quickly. Every file has
one job. Before writing code, decide where it belongs using the map below.

### Folder map
- `src/app/` : routes only. Thin files that assemble things. No logic.
  - `layout.tsx` : root layout, fonts, metadata.
  - `page.tsx` : the home experience. Only lists the chapters in order.
  - Extra pages (for example `events/page.tsx`) get their own folder, only when needed.
- `src/components/chapters/` : one file per story chapter (`GateChapter.tsx`, the landing; `WalkInChapter.tsx`, the
  walk after "Walk In"; later `TicketsChapter.tsx`). A chapter combines scene pieces, a text card and its scroll
  range. Chapters hold no raw animation maths.
- `src/components/scene/` : 3D objects only, one object per file. The landing gate is one CSS 3D stage,
  `GateStage.tsx`, and its layers (`GardenView`, `GateDoor`, `GateWall`, `PalmSway` for the palms' canvases);
  moving it is the camera. `WalkInStage.tsx` is the walk-in's stage, laid over the landing (which the walk
  moves as its camera): the dusk over the lawn, the tents picture and a vignette; moved from `animations/`.
  No page text and no scroll logic.
  Moving objects get their motion as a prop built in `animations/` (see docs/architecture.md).
- `src/components/ui/` : flat 2D interface pieces (`Header.tsx`, `TicketButton.tsx`,
  `ScrollCue.tsx`, `TextCard.tsx`, `QuietButton.tsx`, `PlaqueButton.tsx`, `SceneHeadline.tsx`,
  `CoverFrame.tsx` and `ImageAnchor.tsx` for placing things on spots in a picture that covers
  the screen, `BackdropImage.tsx`, `BrandReveal.tsx`, `ActionButton.tsx` for a scene's main next step such as
  Continue). Reusable and content-free.
- `src/animations/` : all scroll and motion logic. One file per chapter timeline
  (`gateTimeline.ts`, with `gateCamera.ts` for the landing camera's move to its stop in front of the open gate) plus shared
  helpers (`scrollEngine.ts`, `easing.ts`). Ambient motion lives here too (`gardenSway.ts`, the garden's
  swaying foliage; `palmSway.ts` and its GPU program `palmSwayShader.ts`, the palms above the gate's wall).
  The walk-in: `walkInFrame.ts` (plans the walk from the landing's frame; progress p to where the landing and the
  tents picture sit and how far dusk has settled), `walkInDraw.ts` (draws a frame), `walkInPlayer.ts` (plays it by itself; scroll, swipe, keys and mouse drag take over and scrub it both ways;
  Skip) and `walkInComplete.ts` (`onWalkInComplete`, called by Continue).
- `src/hooks/` : custom React hooks (`useReducedMotion.ts`, `useWebGLSupport.ts`, `usePageVisible.ts`,
  `useScrollLock.ts`, `useImagesReady.ts`, `useGateSequence.ts` for the gate's steps, `useGardenSway.ts`,
  `usePalmSway.ts`, `useJourney.ts` for the shared journey state, `useWalkIn.ts` for running the walk-in).
- `src/content/` : all words and data, separate from code (`copy.ts`, `events.ts`,
  `links.ts` for the ticket link, `brand.ts` for the logo file, `gateScene.ts` for the two gate pictures and everything
  measured from them, including the sway regions and the palms, `gateSequence.ts` for every gate timing,
  `walkIn.ts` for the walk-in: `WALK_IN_SECONDS`, the tents picture and where it lies in garden-open, the gap
  between the open doors, the walk's path and its dusk).
- `src/lib/` : small pure helpers (`device.ts`, `webgl.ts`, `glProgram.ts` for compiling a WebGL2 program,
  `gateGeometry.ts` and `doorLayout.ts` for the gate stage's CSS positions, `gateCamera.ts` for where the
  camera stops in front of the open gate, `percentBox.ts`, `gateParts.ts`, `journeyStore.ts` for the shared journey
  state, `walkInView.ts` for the walk-in's view maths, `monotoneCurve.ts` for a smooth path that never overshoots).
- `src/types/` : shared TypeScript types.
- `src/styles/` : `tokens.css` (colours, fonts, spacing) and `globals.css`.
- `public/` : assets, split into `models/`, `textures/`, `images/` (the landing's pictures in
  `images/landing/`, the logo in `images/brand/`), `tour/` (pictures delivered for the walk; only `02-tents-dusk.jpg` is used, served as delivered),
  `fonts/`, `audio/`.
- `assets/tour/` : pictures the user delivered for an earlier Tour (with people in them). Never served; not used.
- `docs/` : project notes (see Read first); `docs/style-references/` holds the style pictures (reference only, never shipped).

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
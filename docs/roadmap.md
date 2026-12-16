# Roadmap

Build in small phases. Finish and check each phase before starting the next.
Tick items off as they are done.

## Phase 1: Setup
- [x] Create the Next.js project with TypeScript and Tailwind.
- [x] Create the folder structure from docs/architecture.md.
- [x] Add tokens.css with placeholder sunset colours.
- [x] Run the site locally and confirm it loads.

## Phase 2: Foundation
- [x] Add the 3D canvas with React Three Fiber.
- [x] Add the scroll engine and a progress value.
- [x] Add Header, TicketButton and ScrollCue.
- [x] Add content files, including the ticket link placeholder.

## Phase 3: First chapters
- [x] Gate chapter.
- [x] Gate chapter rebuilt around one photograph: live text, wind, door cut-outs, opening.
- [x] Interior picture for the doorway (`public/images/interior-scene.png`): the picnic ground
  behind the doors, with brand text and the "Walk In" step.
- [x] Landing rebuilt from two final pictures (`public/images/landing/gate-closed.png` and
  `garden-open.png`): one CSS 3D stage, camera push with the doors swinging open, "Karibu ndani",
  garden sway, Skip, reduced-motion fade. The old WebGL gate and its pictures were removed.
- [x] Landing fixes: breathing space above the headline on every screen, the plaque clickable with a
  real mouse and finger (tested in a real browser), the camera moving on through the doorway with depth,
  and the palms swaying (WebGL2 warp).
- [x] Landing polish: palms sway left and right only; the doors painted in garden-open removed (only the
  swinging halves, now with a visible edge); the garden sharp (prepared 2x copy, depth mask, no lasting
  will-change).
- [x] Sharper garden-open (3072 x 2048) served as it is, alignment measured again; the camera stops a few
  steps back from the open gate (`GATE_END_SCALE`), the doors staying open beside the opening, the whole
  ring kept on screen on phones.
- [x] Gate tweaks: slower door swing (1.6 s), the bright seam light softened to warm gold, and the doors
  resting slightly ajar on a glimpse of the garden.
- [x] The Tour (2026-12-13, replacing the earlier Arrival and Screen chapters and the first, cartoon-like
  Tour): the user's pictures as 2.5D places with depth maps, people removed, one continuous camera take
  from the gate to the cinema grounds, the light from golden hour to blue hour, lights, air, Skip,
  Walk again, auto-walk, still stops for reduced motion.
- [x] Tour phase one (2026-12-14): a 3D garden walk, later replaced on request.
- [x] Tour move (2026-12-15, replacing the 3D garden): five still pictures as one 7 s handheld move, gate to the
  tunnel entrance, auto-play, scrub both ways, Skip, "Karibu ndani" and Continue (`onTourComplete`).
- [x] Walk-in (2026-12-16, replacing the five-picture Tour): one 6 s take from the landing's own frame, through the
  doors, across the lawn to the tents as dusk settles, the tents coming sharp; auto-play, scrub both ways, Skip,
  "Karibu ndani" and Continue (`onWalkInComplete`).
- [ ] The sun setting during the walk-in (the user will give a prompt).
- [ ] The next step after the walk-in, plugged in at `onWalkInComplete` (when asked).

## Phase 4: Story and tickets
- [ ] Remaining chapters.
- [ ] Ticket chapter with the real ticket link.
- [ ] Finale chapter.

## Phase 5: Quality
- [ ] Mobile and weak-device fallback.
- [ ] Reduced-motion version.
- [ ] Text contrast and zoom checks.
- [ ] Loading performance and lazy loading.

## Phase 6: Polish
- [ ] Final brand colours, fonts and logo.
- [ ] Real photos and footage inside the world.
- [ ] Sound design.

## Later
- Extra pages if needed.
- Deployment, planned separately.

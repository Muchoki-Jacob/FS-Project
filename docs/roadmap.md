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
- [x] Karibu ndani video (2026-12-17, replacing the walk-in; revised the same day): one gate only, the camera
  stops with the arch below the brand text, "Walk In" walks through the doorway and blends into the video from
  4.75 s, held at 12 s under "Karibu ndani" and Continue; Skip; portrait framing; stills for reduced motion or a
  failed video; logo backing after the landing; the landing never left blank.
- [x] The doors open onto the event grounds (grounds-open.webp, 2026-12-17) instead of the signpost garden;
  same door swing, ending over the doors painted in the picture.
- [x] "Walk In" plays the user's clip karibu-ndani-arch.mp4 from the landing's own picture (2026-12-17): laid
  exactly over the landing, which follows the clip's camera while the frame grows to the screen; holds at the end.
- [x] The walk-in made smooth (2026-12-17): a gentle entrance, the clip's stall, jump and lurch at the turn
  smoothed frame by frame, and an eased stop at 9.7 s with the whole arch in view.
- [x] The first "Walk In" as smooth as a replay (2026-12-17): the swinging doors settle into the painted ones as
  they open, and the clip is downloaded in full and warmed up beforehand.
- [x] The sunset over the journey (2026-12-17): the sun in the top right sets to the bottom right during the walk,
  golden hour to dusk by the arch, following the clip.
- [x] The sun always behind every object (2026-12-17): drawn only in the open sky measured in each picture and
  clip frame; it sets behind the hedge arch.
- [x] The sun sets on a clear diagonal, seen the whole way (2026-12-17), drawn on a canvas so the walk stays smooth.
- [x] The walk ends on the clip's own frame, the whole arch in view, no zoom or second picture (2026-12-17).
- [x] A phone shows the walk's whole frame, the sun in its own sky (2026-12-17).
- [x] The sun sets toward the bottom right without turning back (2026-12-17).
- [x] The next step after the video, plugged in at `onWalkInComplete` (2026-12-19): the walk dives into the tunnel's
  light and the hero appears out of it.
- [x] The hero: a still night-session photo, only its bulbs twinkling, its screen bright; it loads during the walk,
  so no black screen (2026-12-19).
- [x] The hero tells what Film Sunset is by showing the evening: a headline and short story, "Talk to us",
  four moment cards on a sideways-scrolling row (straight on a wide screen since 2026-12-21, curved on a phone); the sunset night glow over it (2026-12-19).
- [ ] The real "Talk to us" link (WhatsApp, phone or email; placeholder in `content/links.ts`).
- [x] "Watch it come alive" after the hero, reached by scrolling into the big screen; "Keep scrolling" (2026-12-21).
- [x] The events stage: one spotlight, events lying on the floor, ticket link or "Sold out" (2026-12-22).
- [x] The red curtain before the events, opened by the scroll, with one lamp; the visitor chooses the event (2026-12-26).
- [x] "Reserve your evening" at the top right beside the sound switch, once the gate is open, gliding to the events from any section (2026-12-22).
- [x] Sound through the whole site, with an on/off icon at the top right (2026-12-22).
- [x] The user's track in place of the stand-in sound (2026-12-22); their new track in its place (2026-12-26).
- [ ] Before going live: the right to use that track on a website, or music of the user's own in its place.
- [x] The ticket page opens within the site, with "Open in Hustle Sasa" (2026-12-22).
- [ ] A real purchase tried in the ticket window, to its end (M-Pesa and card).
- [x] The real Tigoni Life ticket link on its button (2026-12-22).
- [ ] Events stage: clean posters (these are screenshots).
- [x] The hero and "Watch it come alive" as one connected page: straight into the screen, which fades off as the next appears, no bounce, free scrolling,
  a visible scrollbar (2026-12-21).
- [x] Spotlight's video, the NTV interview, with a cover while it loads and at its end (2026-12-21).
- [ ] The other videos, one for each place and part (from the user); photos or "Video coming soon" until then.
- [ ] The two doors (Mombasa, Nairobi), after it. On hold.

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
- [x] Final brand colours, fonts and logo (2026-12-22).
- [ ] Real photos and footage inside the world.
- [ ] Sound design.

## Later
- Extra pages if needed.
- Deployment, planned separately.
- [x] UX fixes (2026-12-18): one door throughout the swing (68 degrees; since the follow-up below, kept bright); the
  sun fixed in the scene as the camera turns, clear of all text; the walk full screen on a phone, panning to what
  matters; the ending framed by the arch on every window shape; a soft, warm dusk that never dims the lanterns; the
  end card clear of the tunnel with a 48 px Continue; the whole logo on a frosted plate; the brand title on a warm
  shadow; "Walk In" under the doorway; a larger Skip with Esc; an inviting glow on "Karibu ndani". The 7 to 8 s haze
  is in the clip itself.
- [x] Follow-up (2026-12-18): the logo's soft light pool restored (plate removed); the phone's stop at the arch made
  smooth (the pan follows every refresh); golden-hour light as the walk steps onto the field.
- [x] The phone's stop at the arch holds still (2026-12-18): the pan finishes before the braking; the light layers
  cost less (one blended group, idle layers off).
- [x] The sunset changes stage by stage, like a real one (2026-12-18): golden hour, the sun near the horizon, early
  dusk; the sky its own colours, the scene darkening while the lights stay bright.
- [x] The approach to the arch stays a warm early dusk, no drift to white (2026-12-18).
- [x] One door from closed to open, no black doors (2026-12-18): the painted open doors lifted to the closed gate's
  brightness, on the landing and the clip's first seconds; the walk-in's soft edge only where it shows; the logo's
  glow warms into dusk; the top of the hedge sinks into dusk at the end.
- [x] "Karibu ndani" and "Step In" as simple tickets to pick up, no Skip button (2026-12-22).
- [x] One palette (navy, sunset orange, cream, a touch of pink), Bebas Neue and DM Sans, one button family; a smaller
  "Reserve your evening" and drum (2026-12-22).
- [x] The walk darkens little by little into the pages' navy with the sunset low; one zoom into the tunnel with no pause
  (2026-12-22).
- [x] The scrollbar's orange handle visible again (2026-12-22).
- [x] The camera's turn toward the arch without a shake; the sun sets to the south-west, behind the second tent, never drifting
  back (2026-12-22).
- [x] The walk after "Step In" as one finished, steady video for each screen shape, nothing worked out live (2026-12-26).
- [x] The opening screen: the logo alone on navy, its sun rising, instead of the grey and green, and the sharp original logo everywhere, with no cloud behind it (2026-12-26).
- [x] The parts of the night as slideshows on the big screen, six cards, Moments in and Dance out (2026-12-26).
- [x] The user's own 7 photos for each card (2026-12-26).
- [ ] Photos of a singer or a guitarist for Live Performance.

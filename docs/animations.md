# Animations

Goal: the visitor feels they have entered a place, and never gets lost.

## Core idea
Scroll is a camera. Scroll position (0 to 1) moves the 3D camera along a path and shifts
the sky colour, like time passing from golden hour to dusk.

## How it is built
- One shared scroll engine in `src/animations/scrollEngine.ts` turns scroll position
  into a single progress value.
- Each chapter has its own timeline file, for example `gateTimeline.ts`, that reads
  that progress and drives its own scene and text card.
- Shared easing curves live in `easing.ts`. Do not invent new curves per file.

## Motion catalogue (starting set)
1. Gate open (`animations/gateTimeline.ts`, timings in `content/gateSequence.ts`): one
   click on "Karibu ndani" starts the story. It reads as one camera in one scene: the
   whole stage (garden, doors, wall) is scaled together, so nothing is swapped, cut or
   crossfaded. The headline and plaque fade (0.4 s) while the camera moves in one
   continuous glide of 3.3 s (`animations/gateCamera.ts`, the `glide` ease: a slight ease
   in, a long smooth ease out). It goes toward the gate and STOPS a few steps back from it:
   the open gate framed by its wall, the doors swung in on either side, the event grounds
   inside. The stop is worked out on the click for that screen (`lib/gateCamera.ts`,
   `standBackEnd`) from one named constant, `GATE_END_SCALE` in `content/gateSequence.ts`:
   the round opening fills 72% of the screen's height, with at least 12% of the screen left
   for wall and ring beside it on every side, and the whole stone ring is never cropped (at
   least 4% to spare). The ring is centred on screen. On a 1440 x 900 desktop that is 1.43x;
   on a narrow phone the camera pulls back (about 0.6x) to keep the whole ring, and the
   picture's top and bottom edges melt into its own sky and lawn colours around it.
   Scale changes exponentially with time, so the pace feels even. Depth: the garden grows
   more slowly than the wall (its scale is the camera's to the power 0.92), so the wall
   rushes past faster than the garden behind it. The doors are never fully shut: at rest each stands 20 degrees ajar (`doorsAjarDegrees`), a narrow gap
   showing the garden's light and a glimpse of the lawn and trees. From 0.1 s the two door halves swing on inwards over 1.6 s, each on its outer
   edge, in CSS 3D (perspective, rotateY to 68 degrees); over the last 0.6 s of the swing they fade
   away into the open doors painted in the grounds picture beneath them (`doorsSettle`). Each has a thickness: a slim edge
   strip along the seam, lit in a light-wood gradient, that is edge-on while shut and widens
   into view as the door turns. The face keeps the closed gate's brightness all the way: the open doors painted in
   the grounds picture are about 1.46x darker than the closed ones (measured 2026-12-18, the same hue), so on request
   ("the same door, not a door pasted in") they are lifted back on screen by `DoorLift`, a colour-dodge of
   `--color-door-lift` inside each door's measured outline (`paintedOpenDoors` in `content/gateScene.ts`). The darkening
   as they swing (`doorShadeMax`) is gone. They stay open, seen
   beside the opening. The grounds picture (grounds-open.webp) has its own open doors painted in it; 68 degrees
   was measured (2026-12-18) so each swinging door's inner edge ends on its painted one, and the picture moves with the wall
   (`gardenDepth` 0), so only one pair ever shows.
   The garden is always standing behind them. Escape jumps to the end of
   the step that is playing. Nothing on the page scrolls: every step is played.
2. The stop: the camera stops with the whole stone arch below the brand text (measured on each screen,
   `GATE_END_SCALE.belowText` of clear sky between); on a laptop it never pulls back past the picture's edges, so
   only the ring's base may run off the bottom. The brand text fades in (0.8 s), then the "Walk In" plaque (0.5 s
   later), over the landing's own open gate.
3. "Walk In" (`animations/videoHandOver.ts`, maths in `lib/walkInView.ts`): the clip karibu-ndani-arch.mp4
   (`animations/karibuNdaniPlayer.ts`) is downloaded in full once the landing has loaded (`hooks/useFullyLoadedMedia.ts`),
   then warmed up: played unseen for 0.25 s (its first half second is still) and put back at 0 s, so the decoder is
   running and the first real play is as smooth as a replay. It starts as soon as it can play through.
   Its first frame is the open-gate picture itself, measured onto the landing (`videoOnGate`), so it is laid
   exactly over it and fades in over 0.3 s while the clip still stands (it is still until 0.5 s). From 0.5 to
   2.3 s of the clip its frame grows from the landing's framing to cover the screen, in step with the clip's own zoom
   (a smoothstep of the share of the zoom it reaches by 2.3 s), so it sets off as gently as the clip and fades into
   its pace instead of surging; meanwhile the
   landing's layer follows the clip's own camera (`videoCameraTrack`, measured on its wall, a flat plane: a zoom and
   a small shift) and the frame's growth, so the landing around the frame always continues the clip's picture. The
   frame's edges are softened over 1.5% while the landing shows round it. All of it is driven by the clip's own
   frames as they are shown (`animations/videoFrames.ts`, requestVideoFrameCallback), and the frame and the landing
   move as ready-drawn layers; the soft edge is set once, not redrawn each frame. The video's own box is its whole
   frame, covering the screen and centred, so the parts beyond the screen are really there to move into view. The
   frame covers every screen, a phone too (on request, 2026-12-18: no blurred bands). Once the hand-over has ended,
   `animations/videoFocus.ts` moves the frame with each frame shown: on a narrow screen it pans across to what
   matters (`videoFocusTrack`, a smooth curve through keys read from the clip: the way ahead, the tents as they pass,
   the turn toward the arch, the tunnel's middle at the stop), and on a wide window, which crops the frame's height,
   it slides down as the walk brakes so the arch's tip stays in view (`stoppingArch`). Both stay within the frame's
   edges, less the steadying's largest move. The move is made on every screen refresh from the clip's running time,
   not with each new video frame, and follows its target gently (about 0.15 s): as the clip brakes its frames come
   further apart, and the running time advances unevenly between refreshes, so a move made only with each frame, or
   exactly with the time, went in steps. Both moves are finished before the clip brakes (the pan by 8.5 s, the wide
   window's slide over the second before 8.7 s) and the frame then holds still (2026-12-18, measured in Chrome on a
   phone-sized frame: 2.5 px of movement in the whole stop). In slow motion each frame of the clip stays up to 0.3 s,
   so the picture moves in steps; a pan still gliding under it made those steps read as shaking on a phone, while a
   laptop, whose frame was still, looked smooth. The clip's own camera brings the arch to the middle as it stops. Through the turn
   toward the arch the clip's own camera stalls (its sideways drift dies away), jumps about 50 px in one frame
   (5.93 s), races, slows and races again. `animations/videoSteady.ts` moves each frame, on the browser's
   new-frame callback, by that frame's correction (`content/karibuNdaniSteady.ts`: measured frame to frame, smoothed
   with a 0.4 s Gaussian, 3.0 to 8.2 s), enlarging the frame only as much as this screen needs to hide its moved
   edges (up to about 7.5% on a 16:9 screen, eased in and out). By 9.7 s the whole hedge arch is in view and the
   sunset has reached dusk. Into the tunnel (2026-12-19, on request: the walk no longer brakes to a stop at the arch
   under a "Karibu ndani" card): the clip plays on at normal speed to its end (11.9 s), at the tunnel's mouth. From
   10.4 s `animations/tunnelDive.ts` scales the stage toward the tunnel's glowing middle (aimed once, at 56% across and
   64% down the clip's frame as drawn), the push growing with the square of the time gone (to 1.8x by the clip's end).
   At 10.9 s, mid-push, it calls `onWalkInComplete`, and the hero dissolves in over the moving tunnel (1.4 s), still
   (an arrival zoom was tried and removed on request, the same day). Its photo is mounted from the start, hidden, so
   it is loaded before the handover. No screen of its own between them (a golden lantern-light screen was tried and removed, on request, the
   same day: the change should hardly be noticed). Escape goes
   straight to the hero. If the clip has not started 8 s after "Walk In", or fails, the stills take over.
4. Reduced motion: "Karibu ndani" fades to a still of the garden, which fades away onto the stage set at the same
   stop (doors open). After "Walk In" there is no walk: the stills (`animations/stillsSequence.ts`) fade in over the
   landing one after another (1.2 s fade, 1.6 s hold): tents, then arch-tunnel. Then the hero, with no dive. If the video cannot
   play (with motion), the walk runs as usual and the same stills follow it.
5. Text cards: fade and rise in at set scroll points, one at a time.
6. Scroll cue: small line and dot that drift down and loop.
7. Glow pulse: soft pulse on the signature button.
8. Film grain: very light stepped overlay.
9. Idle camera sway: tiny movement so the scene feels alive.
10. Hover states: gentle brightness change on buttons.
11. Ticket step: a short, skippable transition into the ticket moment.
12. Pointer parallax: the camera drifts a little toward the pointer, smoothed
    (`animations/pointerParallax.ts`).
13. Garden sway (`animations/gardenSway.ts`, regions in `content/gateScene.ts`): copies of
    patches of the garden picture under a soft oval mask, leaning gently. Since the grounds
    picture (2026-12-17) there are no regions: its tents and lawn are too distant to move.
    The open doors, ring, wall and grass never move.
    The golden dust and petals are painted in the pictures and stay as they are.
14. Palm sway (`animations/palmSway.ts`, GPU program in `animations/palmSwayShader.ts`, palms
    in `content/gateScene.ts`): the four palms above the wall in gate-closed (two each side;
    the picture has four, measured on the 2880 x 1920 picture) tilt left and right in the
    wind from the first moment and on through the camera move until they leave the screen.
    Every pixel only moves sideways, never up or down, so a tree sways to and fro along one
    line with no circling: the shift grows from nothing at the foot of the trunk to the
    crown, where it equals a tilt of 2 to 2.8 degrees each way (to the power 1.5 of height,
    so the fronds move most). One sway every 5.4 to 7.6 s on a sine (it slows at each end),
    each tree at its own pace and starting point, plus a light sideways flutter in the fronds
    (15% of the lean, a little different at each height). Measured between two frames:
    crowns 3 to 5 px sideways, 0 px up or down. It is a WebGL2 pull warp on a canvas laid over each pair of palms: every
    pixel looks up where it comes from in the still picture, so moving fronds never leave
    a hole. Each palm has a soft oval mask; the bend fades out inside it and the canvas
    fades to see-through at its edge, so the still wall picture shows there and no seam
    can be seen (checked: wall, ring, oaks and the canvas edges differ from the still
    picture by at most 1 of 255). The wind rises over 1.5 s, so the still picture never
    jumps. Without WebGL2 the canvases stay empty and the palms simply stand still.

## How moving 3D objects get their motion
Scene files never work out motion. A timeline in `src/animations/` builds a small
"driver" (for example the parallax) and the chapter passes it to the scene object as a
prop; the scene object only applies the result each frame. The landing gate is DOM: its
parts are tagged with `data-gate-part` and the gate timeline, camera and sways find them
directly inside the gate layer.

## Timing rules
- Fades take 0.6 to 0.9 seconds. Hovers take 0.25 to 0.35 seconds.
- Ceremonial transitions stay at 2 to 3 seconds and can be skipped with Escape (no Skip button, on request, 2026-12-22). The gate's
  move to the open gate takes 3.3 s (asked for: about 3 to 3.5 s); the video after "Walk In" is about 11 s. Every timed step is forced
  to its end shortly after it should finish, because GSAP stretches tweens when frames drop
  on slow devices.
- Only one text message is visible at a time.

## Clarity rules
- The ticket button ("Reserve your evening") is always visible once the gate is open; on the events stage it goes, as each event has its own.
- Show the scroll cue whenever the visitor must scroll to continue.
- Never hide the ticket step behind unexplained scrolling.

## Performance
- Cap pixel ratio at 2 on desktop and lower on phones.
- Lazy-load heavy models and textures.
- Provide a lighter mode for weak phones.
- Respect prefers-reduced-motion: replace the camera walk with simple fades. At the gate
  there is no push, no swing and no sway (garden or palms); "Karibu ndani" is a 0.4 s fade to the garden
  picture, and after "Walk In" the stills fade one into the next. There is no parallax.
- Lighter mode for weak phones (`lib/device.ts`: a phone with 4 or fewer CPU cores or
  4 GB or less memory): pixel ratio capped at 1.25 and no antialiasing.
- Nothing is drawn while the tab is hidden (`hooks/usePageVisible.ts` sets the canvas
  frameloop to "never"). While the landing gate covers the screen the canvas draws only
  on demand, so the gate's animation has the frame time to itself.
- The landing gate needs no WebGL (it is DOM and CSS 3D). Nothing of it is shown until
  both pictures have downloaded and decoded (`hooks/useImagesReady.ts`), then it fades
  in (0.6 s) over the gold sky colour. The stage and the garden are their own compositor
  layers during the move. Measured on an older laptop GPU (Intel HD Graphics 520): 60 fps
  while the gate is closed with the palms swaying; about 49 fps on average over the move
  through the doorway, with frames of about 33 ms in its first second while the doors turn
  during the fast zoom, then smooth. The palm sway uses WebGL2 only for the palms; the
  garden and palm sways are off in the lighter mode for weak phones and while the tab is hidden.
- Both pictures are served as delivered, with no recompression, resizing or CSS filter: gate-closed
  (2880 x 1920 PNG, 6.4 MB) and grounds-open (2000 x 1333 WebP, since 2026-12-17). grounds-open is
  framed closer than gate-closed, so it has about 1.07 image pixels per gate-closed pixel; a sharper
  version, if one is delivered, would only need its size changed in `content/gateScene.ts`.
- Sharpness: the garden looked soft for two reasons. Inside the stage it was enlarged about 3.5x
  as the camera went through the doorway, and it kept `will-change: transform`, so the browser kept
  enlarging a small drawing of it instead of drawing it again. Now the stage and garden are moving
  layers only while they move, then drawn afresh, and the 2x copy gives 1.5 image pixels per screen
  pixel on a 1440 desktop. That prepared copy is gone: the garden picture is served as it is. No CSS filter is used.

## The sunset over the journey (2026-12-17, on request)
- A sun sits in the top-right sky from the first moment on the landing (`components/scene/SunsetSky.tsx`). After
  "Walk In" it sets toward the bottom right, while the light goes from golden hour, through the sun near the
  horizon, to early dusk at the hedge arch, where the lanterns glow against it.
- One number, the sunset's progress (0 to 1), drives it all (`animations/sunsetLight.ts`, looks keyed in
  `content/sunset.ts`, colours in `tokens.css`): the sun's place, size, glow and its turn from pale gold to
  orange-red; the light, the sky's colours and the evening grade (below); and an afterglow low on the right once the
  sun is down.
- Stage by stage, like a real sunset (2026-12-18, on request; before, one even tint lay over the whole scene and
  nothing got darker). In clip seconds: golden hour 0.5 to 3 s (progress 0 to 0.27), the sun near the horizon 3 to
  6 s (to 0.6), after sunset into early dusk 6 to 9.7 s (to 1). Three parts, each keyed in `content/sunset.ts`:
  - The light from the sun's side (`golden`, `warm`): soft-light radial gradients from the right that fade out
    across the scene (`--sunset-golden`, `--sunset-warm`), so the side away from the sun is left cooler. Gold over
    the hand-over, the low sun's orange-rose from about 3 to 6.5 s, both gone before the arch.
  - The sky's own colours (`skyTint`): a multiplied canvas only in the open sky (the same soft mask as the sun),
    from the top of the sky to the horizon with a warm patch about the sun: a gold glaze, then amber by the sun, rose
    above and a first lavender at the top, then blue-violet at the top over an orange-pink ember band
    (`--color-sky-tint-*`). Painted by `animations/skyTintPainter.ts`, laid at each stop's strength.
  - The evening grade (`eveningGrade`): an SVG filter on the Karibu ndani stage (the clip and the stills) raising
    each colour channel to a power, so dark and middle tones darken while the brightest stay as bright; blue is
    darkened least, so the shadows cool. None until the clip covers the screen (2.3 s), so the landing around it is
    never graded differently; at the arch the scene is clearly darker, evening not night, and the lanterns,
    fireflies and the tunnel's glow stand out more, the way lights come on at dusk.
- The approach to the arch (7 to 9.7 s) drifted to white (fixed 2026-12-18, on request). Three causes, three fixes:
  - A pale rim: the sky's colours stopped short of the hedge, the arch's leaves and the tent tops (the outline is
    coarse, kept clear of everything, and its edge softened), leaving a band of the clip's near-white sky that grew
    as the arch filled the screen. The sky's colours now use a wider mask (`skyTintShape.bleed`, `spread`:
    `lib/skyMask.ts` `bleedSky`); the sun keeps the measured sky.
  - The warm light left at about 7.4 s: the low sun's `warm` light now eases only a little after sunset and stays,
    an amber-rose afterglow from the right, to the end.
  - Pale areas glowed: the grade spares everything bright, so the tent canvas and the clip's own milky haze behind
    the arch (brightest 7.3 to 8.8 s) stood out white. A colour matrix before it (`paleDim`, `paleWarm`) lowers each
    channel by the pixel's blue: pale things, high in blue, dim and turn warm cream; the lights, saturated
    orange-gold and low in blue, keep their brightness.
  Before and after pictures at 7.5, 8, 8.5 and 9.7 s, laptop and phone, are in `.claude/arch-check/` (not served).
- Navy and sunset together (2026-12-22, on request: like 4 to 7 in the evening, and in line with the pages after): `nightfall`
  lays the pages' navy from the top, and a little from the ground, with the sunset low between (`--nightfall`). None as
  "Step In" is pressed; it begins at 2.3 s and deepens to the arch. It replaces the `topShade` at the end of the walk. The
  golden light builds more slowly, the low sun's warm light now eases nearly away after sunset, and the grade cools the
  shadows, as orange over navy turned brown.
- Into the tunnel without a pause (2026-12-22, on request): the clip's camera was measured braking from 10 s and still from 11.2 s.
  The push adds just what the clip loses (`tunnelDive.clipPace`), then speeds up, on its own clock, until the hero covers it.
- During the walk the progress follows the clip's own frames, from 0.5 s to its stop at 9.7 s, so the sunset slows
  as the walk slows. Skip glides to dusk (0.6 s). Reduced motion, or a clip that cannot play: it glides with each
  still (0.6 under the tents, dusk under the arch).
- It is light only, blended or filtered over the scene (screen, multiply, soft-light, a filter): the pictures and the clip are never
  altered. Each layer sits directly over the scene at z-13 (no wrapping layer, which would blend the light only with
  itself and lay it flat, milky, over the picture), under all text.
- The sun is always behind everything (2026-12-17, on request). Each picture's open sky was measured offline (sky:
  bright, softly coloured, smooth, unbroken from the top edge): for each of 64 columns, how far down sky reaches. The
  landing's closed-gate picture and the two stills have one outline each; the clip has one for every second frame to
  its stop, smoothed over neighbouring frames keeping the lower edge (`content/skyOutlines.ts`). On every screen
  refresh `animations/skyReader.ts` reads where each picture is drawn and which is showing, stacks their outlines
  (`lib/skyOutline.ts`). `animations/skyPainter.ts` draws that sky once per change as a mask, its lower edge
  softened by 1.2% of the screen height (`lib/skyMask.ts`), and `animations/sunPainter.ts` paints the sun and the
  afterglow on a half-size canvas kept only in it (`lib/sunDrawing.ts`), as `skyTintPainter.ts` does the sky's
  colours; each is redrawn only when something changed. The clip's outline follows the frame being shown. The sun's path crosses the
  doorway's sky and the sky above the tents, then sets behind the hedge arch (`sunPath`).
- The sun's path (revised 2026-12-18, on request): one straight line at an even pace toward the bottom right, from
  (88%, 8%) to (97%, 40%), starting in the sky's top-right corner, clear of the headline and the brand title. It is
  fixed in the scene, not on the screen: the clip's camera turns right toward the arch, so distant things slide left,
  and the sun with them. `content/clipPan.ts` holds that turn for every frame (measured on the far horizon band, 12%
  to 45% down, frame to frame, smoothed over 0.3 s together with the steadying correction); `lib/sunPlace.ts` carries
  the sun by it while the frame grows (to 2.3 s), then holds it at its point in the clip's frame, so the frame's own
  moves (the steadying, a phone's pan) carry it too. It never moves backwards against the scenery, and sinks behind
  the hedge and tents at about 6.5 to 7 s, before the arch. The low sun's disc is lightened toward its core so it stays clear
  against the orange sky. The afterglow sits where it went down.
- Performance: a DOM sun moved and masked every frame (an SVG mask rebuilt each refresh) cost skipped frames; the
  canvas plays as smoothly as with no sunset at all (1 frame skipped in the whole walk, the same as without it).
- The end (2026-12-17, on request): the clip's own stopping frame (9.7 s), the whole arch tunnel in view, shown as
  it is: no glide, no enlargement and no other picture over it. Skip lands on the same frame. On every window shape
  it is framed by the arch (2026-12-18): tip, both lantern pairs and path on a laptop; the tunnel's middle on a phone.
- The haze at about 7 to 8 s, left of the arch (checked 2026-12-18): it is in the clip itself (seen in its frames
  decoded directly, without the page), where the tents fade into a milky band; the steadying's enlargement does not
  cause it. It is left as delivered.

## Performance of the light layers (2026-12-18)
- Measured in Chrome on a phone-sized frame (production build): every layer drawn over the playing video costs the
  compositor, and three soft-light washes plus the sun's screen-blended canvas often halved the frame rate. So the
  golden and warm washes sit in one group that alone is blended, the group is switched off while both are clear
  (from about 7.4 s, so not at the stop), and the sun's canvas is switched off when nothing of it can show (no open
  sky on screen, as at the arch, the glow off screen, or the sun down with no afterglow). The sky reader lists the
  outlined pictures every 30 refreshes instead of every refresh. Short stalls of about 0.1 s remain on this machine
  in every setup, even with all light layers off, so they come from its graphics, not the page.
- The stage-by-stage sunset (2026-12-18) was measured the same way: the dusk wash over the whole scene is gone (the
  grade and the sky's colours replace it), and the walk ran at a steady 60 a second (p90 16.8 ms in three runs,
  before often 33 ms), the same with the grade and the sky's colours switched off, so they cost nothing measurable.
- With the warm light kept to the end of the walk (2026-12-18, arch fix), measured in the built-in browser at phone
  size on the production build: 60 a second (p90 16.8 ms) in four of five runs, the first a cold start at 33 ms.

## Doors, walk-in start, logo glow, hedge top (2026-12-18, on request)
- The open doors: lifted to the closed gate's brightness on the landing (`DoorLift` in `GardenView`) and on the clip's
  first frames (`DoorLift` in `ExperienceVideo`, part "lift"). `videoHandOver.ts` moves the clip's lifts with the clip's
  own camera (`cameraTransform` in `lib/walkInView.ts`) and lets them go between 1.3 and 2.1 s
  (`karibuNdaniTimings.doorLift`), as the golden light comes up over the doorway; then they are taken out. Each door is
  blended on its own and only as large as the door (one lift over the whole frame cost the walk's first seconds
  smoothness; door-sized, runs with and without it measured alike).
- The walk-in start: measured in Chrome, the landing and the clip line up within 1 px on the wall and ring, and the clip
  itself is smooth (30 distinct frames a second, no sway of its own). The frame's soft edge is now only on edges that
  ever come onto the screen (`shownEdges` in `videoHandOver.ts`); an edge that starts beyond the screen and ends on
  its edge stays hard, so no strip of the landing (a different picture there) is blended in. A rippled band low in the
  doorway's lawn around 0.7 to 2 s is in the clip itself. Most of the shaking seen on the dev server came from the
  laptop being overloaded (97% processor, the site open in two browsers) and from the dev build: judge smoothness on
  the production build.
- The logo glow: `sunsetLight.ts` sets `--logo-dusk` (0 to 1, `logoGlowDusk` in `content/sunset.ts`, progress 0.6 to
  0.72, about 6 to 7.1 s); the header crossfades its pale pool (`--logo-backing`) into a smaller warm one
  (`--logo-backing-dusk`).
- The hedge top: `topShade` (progress 0.86 to 1, about 8.4 s to the stop) multiplies a warm umber gradient over the top
  38% of the screen (`SkyPart` "shade", `--sunset-top-shade`), above the lanterns. Raising `paleDim` instead was tried
  and turned the lanterns' white-hot centres a dull grey-green.

## The hero (2026-12-19)
- Only the lights move (on request, 2026-12-19: the photo still; a drift, an arrival zoom, rising fireflies and a
  flicker on the screen were tried and removed): each festoon bulb breathes (`twinkle`, opacity 0.3 to 1 and scale
  0.75 to 1.2, 2.2 to 4.8 s, each started part-way through), CSS only. Each bulb's pace is worked out once with a fixed
  seed (`animations/heroSparkle.ts`), the same on every visit. Reduced motion: the bulbs hold still and lit.
- The cards' row (`animations/momentArc.ts`, `heroArc` in `content/hero.ts`): a straight line on a wide screen
  (`straightFrom`, on request, 2026-12-21), opening on the first card (`straightStartCard`) and put back there each time
  the cards have slid off the screen, so every return finds it at its start (on request, 2026-12-22). With reduced motion
  the cards never slide off, so the row stays where it was left. On a smaller one it is curved: on every scroll of the row (and
  resize), each card sinks `sink * d²` px (plus its own `lift`, so the curve is loose) and turns `turn * d` degrees, d its distance from the row's middle in card
  widths; pressing a side card brings it to the middle (since 2026-12-21 a plain mouse wheel over the row scrolls the page,
  so the visitor is never held there). It opens on a middle card
  (`heroArc.startCard`), so cards show on both sides from the start. Scroll-led only, so it stays
  with reduced motion.
- The headline, its story and the moment cards rise in one after another (`moment-rise`, 0.9 s, from 0.8 s, 0.25 s apart);
  with reduced motion they only fade in. Cards stand upright; only the one touched or under the
  pointer tilts (`tilt` in `heroMoments`, 3 to 4 degrees) and lifts a little (on request, 2026-12-21).

## From the hero to "Watch it come alive" (2026-12-21)
- `animations/intoScreen.ts`, numbers in `content/comeAliveMotion.ts`, run by `hooks/useIntoScreen.ts` through
  `followSection` in `scrollEngine.ts`. Both sections stay fixed; a tall empty stretch of page (1.6 window heights) is
  scrolled through. Shares of that scroll: the hero's words slide off to the left and its cards to the right (0.02 to
  about 0.45) while the camera pushes in on the lit screen until it fills the window (0.04 to 0.8, `lib/screenZoom.ts`).
  Close up the hero fades off (0.54 to 0.8), then the next section appears at full size, in its place (0.62 to 0.86); the
  two overlap a little so it never goes black. Its title, places and cards come last (from 0.74). Back plays in reverse.
- Forward only (on request): the camera never eases back, and nothing carries the page on or snaps it. The scroll alone
  leads, a little smoothed (0.9 s). "Keep scrolling" plays the whole move in 3.4 s.
- Tried and removed (on request): the section growing as a small picture inside the screen, which read as another section
  coming in at the left. (A CSS mask to soften its edges also made the scroll stutter.)
- While moving, `data-moving` holds the photos as ready-drawn layers, pauses the bulbs and drops the glass bar's blur.
  The next section is drawn, clear, from the start, so the first scroll does not wait for it; it is `inert` until reached.
- Reduced motion: no slide, no zoom; the next section fades in with the scroll.
- A choice's picture fades in on the big screen (`screen-change`); the "Keep scrolling" arrow dips softly (`arrow-dip`).

## From "Watch it come alive" to the events stage (2026-12-22)
- The same move again (`animations/intoScreen.ts`, plan `comeAliveToStage`): its title and places slide off left, its
  cards right, the camera goes straight into its big screen, which fades as the stage appears. A quarter of a window's
  scroll of rest lies between the two moves (`COME_ALIVE_REST`). "See upcoming events" at its foot plays the move.
- On the stage (`styles/events-stage.css`): the light flickers on over an empty floor once the visitor has arrived, and
  goes out when they leave. Pressing an event swings the beam over (0.9 s) and its poster
  stands up from the floor and opens in full (0.9 s, after 0.45 s); its details fade in last. The other events step
  aside. On a phone the light stays in the middle, reaches down to the chosen event and lifts its poster into place.
- Reduced motion: the light and posters change place at once with a soft fade, nothing swings or stands up.
- "Reserve your evening" (2026-12-22): the page scrolls itself to the events at one pace (`glideToEvents`, 1.45 s for each
  window height still to go), so the same moves play as when the visitor scrolls; 0.5 s after the curtain opens the light goes to the next event on sale.
- The curtain (2026-12-26): the scroll to the stage is 3.4 window heights. To 25% the page before goes dark, by 37% the closed
  curtain has come up out of the dark (the stage counts as reached, so a video playing before it stops), it rests to 50%, and
  the second half opens it (`content/eventsStage.ts`). At 80% of the opening the light comes on and events can be
  pressed; the page ends as the curtain is fully open. The cloth is drawn on a canvas in 3 px bands, each drawn in
  toward the tie at 66% of the height, its ends following a little later, with a slow wave through it (`lib/curtainDrawing.ts`).
- The lamp's head turns with the beam, and on a wide window the stage moves in by 7% on the lit event (1.4 s).
- Reduced motion: the closed curtain only fades away, the title stands in its place from the start, the lamp holds still.
- The sun and the turn (2026-12-22, on request; replaces "toward the bottom right" above): the sun sinks straight down
  (`sunPath`, 8% to 33% of the height) and the clip's turn carries it left, so on screen it goes to the south-west and
  never back, behind the second tent by about 6.7 s. On a phone it first catches up most of a wide screen's place in the
  scene (`narrowSunCatchUp`), so it stays in view over the tents until it leaves at the lower left (about 5.6 s). The
  steadied frames are drawn on a canvas, never by moving the video.

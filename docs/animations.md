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
   edge, in CSS 3D (perspective, rotateY to 80 degrees). Each has a thickness: a slim edge
   strip along the seam, lit in a light-wood gradient, that is edge-on while shut and widens
   into view as the door turns. The face darkens as it turns away. They stay open, seen
   beside the opening, and are the only doors (garden-open has none painted in its opening).
   The garden is always standing behind them. Then the brand text fades in (0.8 s), then the "Walk In"
   plaque (0.5 s later). "Walk In" pushes on through the doorway (until it has grown past the screen's corners, times 1.05, then
   1.25x further, 2.4 s) and
   the walk-in takes over on the very same frame (no fade). Skip (shown while something moves)
   or Escape jumps to the end of the step that is playing. Scrolling unlocks and the
   scroll cue appears afterwards.
2. The walk-in (`animations/walkInFrame.ts`, numbers in `content/walkIn.ts`): one take, 6 s (`WALK_IN_SECONDS`),
   one progress value p, t = smoothstep(p). The camera is a view of garden-open (centre and width, garden-open
   pixels) at four keys: the landing's own frame (measured on screen at "Walk In", so the first frame is exactly the
   last), "through" (t 0.38, inside the gap between the open doors, so wall and doors are out of frame; they are then
   hidden), "tents" (t 0.72, among the tents, inside both the doorway's ellipse and the tents picture) and the
   close-up (in tents-dusk). Each key's view is the widest that fits there and a little narrower than the last, and
   a monotone cubic runs through them (log of the width, centre x and y), so the walk only moves forward and never
   stops between keys. The landing's whole layer is moved by translate3d and scale to show the view. tents-dusk lies
   on garden-open's blurred tents (`tentsMatch`) with a soft edge, and comes sharp between t 0.54 and 0.72; its soft
   edge closes by the end. Dusk (a see-through tint, a darkening and a vignette) settles over the lawn from t 0.12
   to 0.74. After "Walk In" it plays by itself (`animations/walkInPlayer.ts`, timed by
   requestAnimationFrame, follow 1.0); scroll, swipe, keys or a mouse drag take over and scrub it both ways
   (follow 0.12 per frame); Skip glides to the end. Past p 0.96 "Karibu ndani" and Continue fade up; Continue
   calls `onWalkInComplete`.
3. Reduced motion: the walk-in is its end frame, still, fading in over the gate, with "Karibu ndani" and Continue.
4. Text cards: fade and rise in at set scroll points, one at a time.
5. Scroll cue: small line and dot that drift down and loop.
6. Glow pulse: soft pulse on the signature button.
7. Film grain: very light stepped overlay.
8. Idle camera sway: tiny movement so the scene feels alive.
9. Hover states: gentle brightness change on buttons.
10. Ticket step: a short, skippable transition into the ticket moment.
11. Pointer parallax: the camera drifts a little toward the pointer, smoothed
    (`animations/pointerParallax.ts`).
12. Garden sway (`animations/gardenSway.ts`, regions in `content/gateScene.ts`): once the
    camera is inside, the distant tall tree, the trees on the left and the bunting seen
    through the doorway sway gently and forever: 3 to 4 garden pixels (about 2 to 3
    screen pixels), one sway every 6.4 to 8.8 s. Each is a copy of its patch of the
    garden picture under a soft oval mask, leaning from its base (tops move most) and
    sliding a little. The signpost, open doors, ring, wall and near grass never move.
    The golden dust and petals are painted in the pictures and stay as they are.
13. Palm sway (`animations/palmSway.ts`, GPU program in `animations/palmSwayShader.ts`, palms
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
- Ceremonial transitions stay at 2 to 3 seconds and can always be skipped. The gate's
  move to the open gate takes 3.3 s (asked for: about 3 to 3.5 s) and "Walk In" 2.4 s. Every timed step is forced
  to its end shortly after it should finish, because GSAP stretches tweens when frames drop
  on slow devices.
- Only one text message is visible at a time.

## Clarity rules
- A Tickets button is always visible.
- Show the scroll cue whenever the visitor must scroll to continue.
- Never hide the ticket step behind unexplained scrolling.

## Performance
- Cap pixel ratio at 2 on desktop and lower on phones.
- Lazy-load heavy models and textures.
- Provide a lighter mode for weak phones.
- Respect prefers-reduced-motion: replace the camera walk with simple fades. At the gate
  there is no push, no swing and no sway (garden or palms); "Karibu ndani" is a 0.4 s fade to the garden
  picture, and "Walk In" is a 0.4 s fade. There is no parallax.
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
  (2880 x 1920 PNG, 6.4 MB) and garden-open (3072 x 2048 PNG, 13 MB, replaced 2026-12-13 by a sharper
  version). At the camera's stop garden-open has 2.1 image pixels per screen pixel on a 1440 desktop,
  1.07 on a 2x screen and 1.5 on a 3x phone. It is the largest download on the page.
- Sharpness: the garden looked soft for two reasons. Inside the stage it was enlarged about 3.5x
  as the camera went through the doorway, and it kept `will-change: transform`, so the browser kept
  enlarging a small drawing of it instead of drawing it again. Now the stage and garden are moving
  layers only while they move, then drawn afresh, and the 2x copy gives 1.5 image pixels per screen
  pixel on a 1440 desktop. That prepared copy is gone: the sharper garden-open (2026-12-13) is served
  as it is. No CSS filter is used.

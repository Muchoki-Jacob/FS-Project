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
   click on "Come In" starts the story. It plays like walking into the park in a film:
   one continuous, slow forward camera move, with no white, flash or crossfade. The
   headline and plaque fade and the wind dies down (0.4 s), and the doors swing away from
   the visitor on their outer hinges (3.5 s). The picnic ground is already standing
   behind them, seen through the gap from the start. The camera walks from the click to
   standing inside in 7 s: gently up to pace, steady, gently to a stop, with a slight
   vertical float. The camera is on one fixed eye level (the horizon) and moves only
   forward, so the horizon stays at the same screen height and the path stays level. The gate frame, fence and door edges slide past the screen edges and
   the grounds grow to fill the screen. The brand text fades in (0.8 s), then the "Walk
   In" plaque (0.5 s later). "Walk In" walks on toward the big screen in the same way
   (4.5 s), and the Arrival chapter fades in over its last 0.6 s. Skip or Escape jumps straight to Arrival from any of these steps. Scrolling
   unlocks and the scroll cue appears afterwards.
2. Camera walk: scroll moves the camera along a path.
3. Sky shift: colour ramps from gold to dusk with scroll.
4. Text cards: fade and rise in at set scroll points, one at a time.
5. Scroll cue: small line and dot that drift down and loop.
6. Glow pulse: soft pulse on the signature button.
7. Film grain: very light stepped overlay.
8. Idle camera sway: tiny movement so the scene feels alive.
9. Hover states: gentle brightness change on buttons.
10. Ticket step: a short, skippable transition into the ticket moment.
11. Pointer parallax: the camera drifts a little toward the pointer, smoothed
    (`animations/pointerParallax.ts`).
12. Gate wind (`animations/gateWind.ts`, `animations/windShaderChunk.ts`): a shader
    gently warps the gate picture where the wind mask allows: palm fronds and trunks,
    the tall foreground grass, and the flower petals (very lightly). Movement grows with
    height, so trunk bases stay still and frond tips move most. It is a slow main sway
    plus occasional gusts, a few pixels at 1080p. Doors, posts, fence, ground and path
    never move. Grass regions move only warm (golden) pixels, so the green lawn stays
    still; flower regions also skip anything next to a dark pixel, so the fence stays
    still. All regions and numbers are in `content/gateWind.ts`; set `SHOW_WIND_MASK`
    to true to see the mask (red = moves, blue = held still). The gate has no birds,
    pollen, twinkling lights or sun glow.

## How moving 3D objects get their motion
Scene files never work out motion. A timeline in `src/animations/` builds a small
"driver" (for example the parallax, the wind or the gate's `GateMotion` values) and the
chapter passes it to the scene object as a prop; the scene object only applies the
result each frame.

## Timing rules
- Fades take 0.6 to 0.9 seconds. Hovers take 0.25 to 0.35 seconds.
- Ceremonial transitions stay at 2 to 3 seconds and can always be skipped. The gate walks
  are the exception, on request (7 s and 4.5 s, always skippable). Every timed step is forced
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
  there is no wind; "Come In" is a 0.4 s crossfade from the gate picture to the picnic
  picture instead of the walk, and "Walk In" is a 0.4 s fade. There is no parallax.
- Lighter mode for weak phones (`lib/device.ts`: a phone with 4 or fewer CPU cores or
  4 GB or less memory): pixel ratio capped at 1.25 and no antialiasing.
- Nothing is drawn while the tab is hidden (`hooks/usePageVisible.ts` sets the canvas
  frameloop to "never"); the wind carries on where it stopped.
- Without WebGL the canvas is not created and the gate shows as a plain picture; "Come In"
  crossfades it to the plain picnic picture and "Walk In" fades that away.

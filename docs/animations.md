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
1. Gate open: a single click starts the story. Doors or screen reveal, UI fades in.
2. Camera walk: scroll moves the camera along a path.
3. Sky shift: colour ramps from gold to dusk with scroll.
4. Text cards: fade and rise in at set scroll points, one at a time.
5. Scroll cue: small line and dot that drift down and loop.
6. Glow pulse: soft pulse on the signature button.
7. Film grain: very light stepped overlay.
8. Idle camera sway: tiny movement so the scene feels alive.
9. Hover states: gentle brightness change on buttons.
10. Ticket step: a short, skippable transition into the ticket moment.

## Timing rules
- Fades take 0.6 to 0.9 seconds. Hovers take 0.25 to 0.35 seconds.
- Ceremonial transitions stay at 2 to 3 seconds and can always be skipped.
- Only one text message is visible at a time.

## Clarity rules
- A Tickets button is always visible.
- Show the scroll cue whenever the visitor must scroll to continue.
- Never hide the ticket step behind unexplained scrolling.

## Performance
- Cap pixel ratio at 2 on desktop and lower on phones.
- Lazy-load heavy models and textures.
- Provide a lighter mode for weak phones.
- Respect prefers-reduced-motion: replace the camera walk with simple fades.

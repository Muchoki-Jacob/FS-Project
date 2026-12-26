Scroll and motion logic: one timeline per chapter, plus scrollEngine, easing, the gate camera, the garden
sway and the palm sway (with its GPU program). After "Walk In": videoHandOver (the clip laid over the
landing, growing to the screen as the landing follows its camera; it also carries the lift on the clip's open doors), videoSteady (the per-frame correction through the
clip's turn), videoFrames (a callback for each frame shown), sunsetLight (the sun's look, the golden and warm light, the dusk at the top, the evening grade and the logo glow's dusk), skyPainter (each refresh: reads the open sky once and runs the two below), skyTintPainter (the sky's own colours, only in the open sky), sunPainter (the sun painted only in the open sky), skyReader (where the sky is on screen, and the clip as drawn), videoFocus (keeps what matters in view once the clip
covers the screen: a phone's pan, the arch framed), karibuNdaniPlayer (cues the clip, plays it to its end), tunnelDive (the push into
the tunnel, the hero dissolving in mid-push), stillsSequence (the reduced-motion stills), walkInComplete (onWalkInComplete, called as the
walk ends: the hero), and heroSparkle (each hero bulb's twinkle, worked out once; the motion is CSS).
- `momentArc.ts`: the hero cards' sideways-scrolling row (straight on a wide screen, curved on a smaller one).
- `intoScreen.ts`: the scroll from one section into the next through its big screen (hero to "Watch it come alive", and that to the events stage).
- `stageCurtain.ts`: the events stage's curtain, opened by the scroll.

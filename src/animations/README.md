Scroll and motion logic: one timeline per chapter, plus scrollEngine, easing, the gate camera, the garden
sway and the palm sway (with its GPU program). After "Step In": walkHandOver (the finished walk video laid over
the landing, then grown to the screen), karibuNdaniPlayer (warms it up and plays it), videoFrames (a callback for each frame, or once at a moment).
sunsetLight (the sun's look, the light, the evening grade, the logo's turn to cream), skyPainter (each refresh: reads the open sky once and runs the two
below), skyTintPainter (the sky's own colours), sunPainter (the sun), skyReader (where the sky is on screen): for the landing and the stills only.
stillsSequence (the reduced-motion stills), walkInComplete (onWalkInComplete, called as the
walk ends: the hero), and heroSparkle (each hero bulb's twinkle, worked out once; the motion is CSS).
- `momentArc.ts`: the hero cards' sideways-scrolling row (straight on a wide screen, curved on a smaller one).
- `intoScreen.ts`: the scroll from one section into the next through its big screen (hero to "Watch it come alive", and that to the events stage).
- `stageCurtain.ts`: the events stage's curtain, opened by the scroll.

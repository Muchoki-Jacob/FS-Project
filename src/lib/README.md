Small pure helpers (device, WebGL check, compiling a WebGL2 program, the gate stage's geometry and door
layout, where the gate camera stops in front of the open gate, percentage boxes, finding the gate's moving parts,
journey store, and walkFit: which walk video suits a screen and how it lies on the landing). polygonClip: a measured shape placed over its picture (box,
clip-path, the picture's middle as transform-origin).
skyOutline: where open sky lies on screen, from the measured outlines. skyMask: the open sky as a soft mask (and a slightly wider one for the sky's colours), and keeping a canvas's drawing to it. skyCanvas: sizing and switching the sky's canvases. sunDrawing: draws the sun on a canvas, kept softly to that sky. skyTintDrawing: draws the sky's own colours, kept to it too.
sunPlace: where the landing's sun is on screen.
screenZoom: the zoom into a photo's big screen.
`stagePlaces.ts`: where each event lies on the events stage. `sectionIds.ts`: the ids of the scrolled sections.
- `soundStore.ts`, `soundPlayer.ts`: whether the site's sound is on, and playing it.
- `curtainDrawing.ts`: draws the events stage's curtain at any point of its opening.

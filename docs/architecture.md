# Architecture

Goal: a clean code base where anyone reviewing a file can tell what it is for, and
where any new idea should live.

## The layers
Code is split by job. A file belongs to exactly one layer.

1. Content: words and data (`src/content/`). No code logic.
2. Tokens: colours, fonts, spacing (`src/styles/`).
3. UI: flat 2D pieces (`src/components/ui/`).
4. Scene: 3D objects (`src/components/scene/`).
5. Animations: scroll and motion logic (`src/animations/`).
6. Chapters: join scene, UI, content and animation for one story moment
   (`src/components/chapters/`).
7. App: routes that only list chapters (`src/app/`).

## Dependency rules
- Higher layers may use lower ones. Never the other way round.
- Scene and UI files never import from chapters or app.
- Scene files never contain page text. UI files never contain 3D code.
- Animation files never contain text or styling.
- Chapters do not contain raw animation maths. They call a timeline from animations.

## Folder map
- `src/app/`: layout.tsx, page.tsx, and one folder per extra page.
- `src/components/chapters/`: one file per chapter.
- `src/components/scene/`: one 3D object per file. The gate is GateStage, GateLayers, GateCamera,
  GroundsPlate, GateBackdrop and GateDoorLayer.
- `src/components/ui/`: Header, TicketButton, ScrollCue, TextCard, QuietButton, PlaqueButton,
  SceneHeadline, ImageFrame, ImageAnchor, BackdropImage, BrandReveal (SoundToggle to come).
- `src/animations/`: one timeline per chapter, plus scrollEngine and easing. The gate also has
  gateWind (wind driver) and windShaderChunk (the wind GLSL).
- `src/hooks/`: useScrollProgress, useReducedMotion, useSectionProgress, useGateOpen,
  useDeviceProfile, useViewportSize, useWebGLSupport, usePageVisible, useScrollLock, useEscapeKey,
  useGateSequence.
- `src/content/`: copy, events, links (the ticket link), gateScene (the gate image and everything
  measured from it), gateWind (wind regions, still regions, wind numbers, mask debug flag).
- `src/lib/`: device, WebGL check, image fit, image geometry, shader colours, scene tunnel, journey store.
- `src/types/`: shared types.
- `src/styles/`: tokens.css, globals.css.
- `public/`: models, textures, images, fonts, audio.
- `docs/`: these notes.

## Where new work goes
- New story moment: chapter file, timeline file, one line in app/page.tsx.
- New 3D object: components/scene.
- New button, card or label: components/ui.
- New wording or event data: content.
- New motion behaviour: animations.
- New page: new folder in app.
- Used in two or more places: move to ui, hooks or lib.

## File rules
- One component per file, under about 150 lines.
- First line of every file says what it is for.
- Descriptive names, strict TypeScript, no magic numbers.

## Decision log
When a placement is unclear, decide it once and write it here with the date.
- 2026-12-02: `components/chapters/DevScrollCheck.tsx` is temporary, not a story chapter. It wires
  scroll progress to the debug readout and scroll cue. Delete it in Phase 3 when real chapters arrive.
  (Done: deleted in Phase 3, along with `ui/ProgressReadout.tsx`.)
- 2026-12-02: The scroll engine (`animations/scrollEngine.ts`) measures progress from the top of the
  page (0) to the maximum scroll (1). It does not use an element as the trigger, because `<html>` is
  `height: 100%` and would give a zero-length range.
- 2026-12-02: The 3D canvas is loaded browser-only through `components/scene/SceneCanvasLoader.tsx`
  (`next/dynamic` with `ssr: false`, which must live in a Client Component).
- 2026-12-02: There is one shared canvas. A chapter sends its 3D objects into it with
  `useSceneSlot(...)` from `lib/sceneTunnel.ts`; `SceneCanvas` renders them. This keeps each
  chapter's 3D and text in one file. Written in-house instead of adding `tunnel-rat` (unmaintained).
- 2026-12-02: Gate state needed by more than one chapter ("has the gate opened?") lives in
  `lib/journeyStore.ts`, read through `hooks/useGateOpen.ts`.
- 2026-12-02: `components/chapters/JourneyScrollCue.tsx` is a journey-wide piece, not a story
  chapter. It joins the ScrollCue UI with gate state and scroll progress, which is chapter-layer work.
- 2026-12-02: Each chapter measures its own scroll progress through its section element
  (`hooks/useSectionProgress.ts`). Section heights are set in the chapter file.
- 2026-12-02: Positions shared by scene objects and camera timelines (gate line, door size,
  fence curve, screen position, camera field of view) live in `lib/worldLayout.ts`.
- 2026-12-02: Scene files may not import from animations (lower layer), so moving objects
  receive their motion as a prop: a driver or function built in `src/animations/` and
  passed in by the chapter (`FlockDriver`, `ParallaxDriver`, `BulbGlow` in `types/scene.ts`).
- 2026-12-02 (replaced 2026-12-03): the modelled 3D gate (GateGarden, fence, trees, string lights,
  grass, path, bean bag crowd, birds, twinkle) was removed. See the 2026-12-03 entries.
- 2026-12-02: The canvas reads pointer events from `document.body`, because page text sits on
  top of it; without this the camera parallax could not follow the mouse.
- 2026-12-02: The lighter mode is decided once per visit in `lib/device.ts` and read through
  `hooks/useDeviceProfile.ts`.
- 2026-12-03: The Gate chapter is built from one photograph, `public/images/gate-scene.png`. Everything
  the visitor sees there comes from that image: no modelled geometry. Later chapters may still use
  placeholder 3D objects.
- 2026-12-03: The gate draws in its own layer on top of the shared canvas (`scene/GateStage.tsx`, drei
  `Hud`), with its own camera (`scene/GateCamera.tsx`). The journey's camera rig stays untouched, and
  the Arrival scene shows through when the gate fades. `GateLayers` is the one gate file that composes
  others (it also loads the pictures).
- 2026-12-03: One placement rule, `lib/imageFit.ts`, decides where the picture sits on screen: like
  CSS cover, centred on the doorway, but it never crops `alwaysVisibleArea` (doors, posts, headline
  line). Both the 3D camera and the HTML layer (`ui/ImageFrame.tsx`) use it, so live text sits exactly
  on its spot in the picture. Positions in `content/gateScene.ts` are in source-image pixels.
- 2026-12-03: The image has a thin grey screenshot frame with rounded corners. It is cropped out by
  `gateImage.content` in `content/gateScene.ts`, not by editing the file.
- 2026-12-03: The doors are separate layers cut from the same picture along measured outlines
  (`content/gateScene.ts`), drawn with the same pixels and no colour conversion. Under them the
  backdrop is the untouched picture; its doorway only opens onto the grounds once the doors move. At rest that makes the doors identical to the original, with no seam.
- 2026-12-03: The custom shaders draw stored colours unchanged (raw texture, no colour conversion, no
  tone mapping), so the picture looks exactly like the file. `lib/shaderColour.ts` hands token colours
  to shaders in the same plain sRGB numbers.
- 2026-12-03: Wind is motion, so its GLSL and uniforms live in `animations/` (`gateWind.ts`,
  `windShaderChunk.ts`) and reach the backdrop as a `WindDriver` prop, like the other drivers. Its
  regions and numbers are content (`content/gateWind.ts`). React Three Fiber copies a `uniforms` prop,
  so `step()` writes into the live material's uniforms.
- 2026-12-03: The GL gate tells the chapter when its pictures have loaded (`onReady`). Until then, and
  always when WebGL is missing (`lib/webgl.ts`), the HTML layer shows the plain picture
  (`ui/BackdropImage.tsx`). Without WebGL the canvas is not created at all.
- 2026-12-03: Scroll locking and Escape handling moved out of the Gate chapter into
  `hooks/useScrollLock.ts` and `hooks/useEscapeKey.ts`, to keep the chapter short.
- 2026-12-03: `ui/ActionButton.tsx` became `ui/QuietButton.tsx` (Skip). The gate's main action is now
  `ui/PlaqueButton.tsx`, so the primary pill style was removed. `hooks/useViewportAspect.ts` became
  `hooks/useViewportSize.ts`; the arrival walk now starts at a fixed spot, because there is no 3D gate
  to frame.
- 2026-12-03: The gate opening is one continuous move into a place, not a change of picture. The
  picnic ground (`public/images/interior-scene.png`) is a second plane in the same 3D scene
  (`scene/GroundsPlate.tsx`), standing `groundsDepth` (2.5) camera distances behind the gate. It is
  made just big enough to cover everything the camera sees at every point of its travel (checked at
  200 points, plus a 4% margin), so no edge or empty space ever shows, even just after passing the
  gate. It is never stretched. The camera stops `insidePastGate` (6%) of the way to the grounds,
  clear of the open doors. The gate
  backdrop always has a hole along the doorway outline, so the grounds show through exactly where
  the doors are. There is no crossfade between the pictures and no jump in scale.
- 2026-12-03: Where the camera stands at each step is pure geometry in `lib/gateCameraPath.ts`.
  `GateStage` computes it and `GateCamera` only moves between the points.
- 2026-12-04: Level ground. The visitor used to seem to drop into a ditch: the interior's horizon was
  at 38% of its picture but the gate's horizon sits 59% down the screen, and the camera also rose
  as it travelled, so the horizon climbed from 38% to 28% of the screen (about 330 px at 1080p).
  Now the camera has one fixed eye level for the whole sequence (the gate's horizon, `gateHorizonY`
  = 397, through the doorway's centre column) and moves only forward along z. The gate picture is
  still framed exactly as fitted by an off-axis lens (`GateCameraPath.lensShift`, applied with
  `camera.setViewOffset` in `GateCamera`): the middle of the screen sits above the line of sight,
  so the line of sight stays on the horizon while the framing at rest is unchanged. A point on the
  horizon has the same height as the camera, so it can never move on screen however far we walk.
  The grounds' horizon row (`groundsImage.horizonY` = 390) is put on that same eye level, and its
  centre column (`axisX` = 772, the path and the big screen) on the doorway's column, so the path
  runs straight ahead. The horizon is the same screen height at the start, middle and end of
  "Come In" and through "Walk In" (58.8% from the top at 1080p; the only motion is the walking
  sway, a few pixels, zero at the start and end). "Walk In" walks straight along z (the big screen
  is on the line of sight), so it no longer drifts toward a point below the horizon.
- 2026-12-04: Lining up the grounds is tuned with two named values, `groundsAlignment.offsetY`
  (gate-picture pixels as seen through the open doors, positive = lower) and `groundsAlignment.scale`
  (multiple of the smallest size that covers; never below 1) in `content/gateScene.ts`. Measured
  values (gate 1057 x 707, interior 1536 x 1024): gate horizon through the gap y 397, doors meet
  the ground at y 509 to 515, doorway top y 174 (horizon is 65% down the doorway); interior ridge
  horizon y 390 (38%), far lawn edge y 545, fence feet y 727, path reaches the bottom edge y 1024,
  its own open doors run off the bottom edge so no threshold is visible. Because the interior has
  only 38% sky and the screen needs 59%, the picture must be enlarged 2.3x at 1080p once inside
  (1.5x if its horizon were 59 to 62% down). The interior should be regenerated with its horizon
  at about 600 to 635 px of 1024.
- 2026-12-04: The ground at the threshold cannot be matched in code, so no code was changed for it.
  At 1920 x 1080, with the doors open, the gate's ground meets the threshold at screen y 846 (horizon
  y 635). The garden picture shows its row 529 there, the far edge of the lawn by the trees, not
  ground near the doors. The garden's nearest ground (the path at its bottom edge, row 1024) lands at
  screen y 1599, 753 px below the threshold and off screen: that is the "ditch". The colours differ
  too: gate ground at the threshold averages RGB 198 142 42; the garden at that line 123 68 18.
  Shrinking the garden picture until its path meets the threshold (to 22% of its size) leaves its sky
  covering only 32% of the open doorway, and stretching or warping it would distort the people and
  the screen. The garden picture was taken from higher up looking down at its ground; it must be
  regenerated from the gate's own viewpoint (brief: eye-level view from the gate threshold, horizon 60 to 65% down, the path starting at the bottom edge) before this can be fixed.
- 2026-12-04: A regenerated garden picture replaced `public/images/interior-scene.png` (the first version
  is kept outside the repository). Measured: ridge horizon y 427 of 1024 (42%), path centred on x 785,
  sun upper right at about (1210, 417), lawn far edge about y 553. Its own doors and fences are still
  at both edges. `groundsImage.horizonY` is now 427 and `axisX` 785. The step at the threshold is
  smaller but still there: at 1920 x 1080 the gate's ground meets the threshold at screen y 846 and
  the garden's nearest path lands at y 1464, 618 px below (464 px on a 390 x 844 phone). The near path
  colour is closer (RGB 182 105 46 against the gate's 198 142 42). The horizon must be about 62% down
  for the grounds to meet.
- 2026-12-03 (revised the same day, see below): The gate sequence is: closed (headline, "Come In")
  -> opening (doors open while the camera walks through the doorway) -> inside (brand text "FILM
  SUNSET" and its tagline fade in, then the "Walk In" plaque) -> walking (the camera walks on toward
  the big screen and the scene fades to the Arrival chapter) -> open (scrolling unlocks, scroll cue
  shows). Its state lives in
  `hooks/useGateSequence.ts`; every timing is in `content/gateSequence.ts`. Skip and Escape work
  from the opening onward and jump straight to Arrival. The closed gate shows no Skip, so it keeps
  one action. Wind runs on the closed gate only and dies down after "Come In".
- 2026-12-03: The gate transition is a walk into the park, like a film shot: one continuous, slow
  forward camera move with no white, no flash, no bloom and no crossfade. The golden bloom layer
  (`scene/LightBloom.tsx`) and the doorway reveal fade (`motion.reveal`) were removed. The picnic
  ground is always standing behind the doors (the doorway hole is permanent), so it shows through
  the gap from the start and widens as the doors part; it never fades or flashes in.
- 2026-12-03: "Come In" timing: the text fades (0.4 s), the doors open over 3.5 s from 0.3 s, and
  the camera walks from the click to standing inside in 7 s. "Walk In" walks on toward the screen
  in 4.5 s, and the Arrival chapter fades in over its last 0.6 s. Each walk uses `walkEase`
  (`animations/easing.ts`): a smooth speed-up over the first quarter, a steady pace, and a smooth
  slow-down over the last quarter, with a slight vertical float (`motion.sway`, 3 gate-picture
  pixels every 1.4 s) that grows and settles with the pace, so the walk starts and ends still. All
  of these numbers are in `content/gateSequence.ts` (`openingTimings`, `walkInTimings`, `walkFeel`).
  These walks are longer than the 2 to 3 seconds CLAUDE.md sets for ceremonial transitions, on
  request; Skip and Escape stay available throughout.
- 2026-12-03: Reduced motion, and no WebGL: each step is a 0.4 s crossfade between plain pictures.
  "Come In" crossfades the gate to the grounds picture (`BackdropImage cover`, above the canvas);
  with WebGL the 3D scene moves to the inside view unseen beneath it. "Walk In" fades it away to
  the Arrival chapter. No golden or white light is used.
- 2026-12-03: `scene/DoorwayLight.tsx` (golden light in the doorway while there was no interior
  picture) was removed; the grounds picture replaces it.

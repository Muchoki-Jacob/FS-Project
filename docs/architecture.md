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
- `src/components/scene/`: one 3D object per file. The landing gate is GateStage (one CSS 3D stage,
  moved as the camera) and its layers GardenView, GateDoor and GateWall. `WalkInStage` is the walk-in's stage over the landing
  (the dusk over the lawn, the tents picture, the vignette).
- `src/components/ui/`: Header, TicketButton, ScrollCue, TextCard, QuietButton, PlaqueButton,
  SceneHeadline, CoverFrame, ImageAnchor, BackdropImage, BrandReveal, ActionButton (SoundToggle to come).
- `src/animations/`: one timeline per chapter, plus scrollEngine and easing. The gate also has
  gardenSway (the swaying foliage seen through the doorway). The walk-in: walkInFrame, walkInDraw, walkInPlayer, walkInComplete.
- `src/hooks/`: useScrollProgress, useReducedMotion, useSectionProgress, useGateOpen,
  useDeviceProfile, useWebGLSupport, usePageVisible, useScrollLock, useEscapeKey, useImagesReady,
  useGateSequence, useGardenSway, useJourney, useWalkIn.
- `src/content/`: copy, events, links (the ticket link), brand (the logo file), gateScene (the two landing pictures and
  everything measured from them, including the sway regions), gateSequence (every gate timing), and for the walk-in
  walkIn (WALK_IN_SECONDS, the tents picture's match, the door gap, the path and the dusk).
- `src/lib/`: device, WebGL check, gateGeometry and doorLayout (the gate stage's CSS positions),
  percentBox, gateParts (finds the stage's moving parts), the journey store, walkInView and monotoneCurve.
- `src/types/`: shared types.
- `src/styles/`: tokens.css, globals.css.
- `public/`: models, textures, images (the landing's two pictures in `images/landing/`), `tour/` (pictures delivered for the
  walk; only 02-tents-dusk.jpg is used, as delivered), fonts, audio.
- `assets/tour/`: pictures delivered for an earlier Tour (with people). Never served; not used.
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

Note: the entries dated 2026-12-03 and 2026-12-04 about the photographic gate (WebGL layers, Hud, gate camera
and camera path, grounds picture, wind shader, image fit, crossfades without WebGL) describe the first landing.
It was removed on 2026-12-12 and replaced by the landing described in the 2026-12-12 entries at the end; those
older entries are kept as history only. The old version is in git at commit "checkpoint before new landing".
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
  -> opening (doors open while the camera walks through the doorway; since 2026-12-13 it stops in front of the
  open gate) -> inside (brand text "FILM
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
- 2026-12-12: The landing was rebuilt from two final pictures of one scene,
  `public/images/landing/gate-closed.png` and `public/images/landing/garden-open.png` (2880 x 1920 each).
  The old gate (WebGL layers, wind shader, camera path, grounds picture, image fit helpers, old pictures and
  wording) was deleted. The rule: one camera in one scene, never a crossfade, cut, flash or slide between the
  pictures.
- 2026-12-12: The two pictures are not framed alike. Matching the stone ring (correlation 0.96) shows that
  garden-open is gate-closed scaled 1.36x about the door's centre (1432, 1052) and moved (+9, -98) px
  (`gardenAlignment` in `content/gateScene.ts`). So garden-open alone cannot fill the closed view, and the
  closed view could not look like gate-closed if its wall came from garden-open. The stage is therefore, from
  the back: garden-open lined up behind the doorway (`GardenView`), the two door halves cut from gate-closed
  (`GateDoor`), then gate-closed with the doorway cut out (`GateWall`). The wall, ring and sky come from
  gate-closed; everything seen through the doorway comes from garden-open. The camera push ends exactly on
  garden-open's framing (scale 1.36 and the same offset), so the end frame matches garden-open through the
  doorway; the wall's stones are gate-closed's own, which differ slightly in texture.
- 2026-12-12: The landing is plain DOM and CSS 3D, not WebGL: it needs no canvas, so it works without WebGL and
  the closed state draws exactly the picture's pixels (checked against gate-closed.png: mean difference 0.8 of
  255). The doorway is an ellipse (radii 444 x 457 px); the wall's hole is cut 0.8% larger and the doors 2%
  larger, so no closed-door rim is left on the ring and no gap shows; the halves overlap 2 px at the seam.
  Each door is its own small box (cheap to turn in 3D) holding the whole picture, offset so its pixels land
  where the wall's do.
- 2026-12-12: The stage's parts carry a `data-gate-part` attribute and the timeline finds them inside the gate
  layer (`lib/gateParts.ts`). Passing objects of React refs to the stage trips the React Compiler lint
  (`react-hooks/refs`), and a single layer ref keeps the scene components free of motion plumbing.
- 2026-12-12: `ui/CoverFrame.tsx` replaces `ui/ImageFrame.tsx` and `lib/imageFit.ts`: it places a box of the
  picture's shape that covers the screen, centred on a focus point (the doorway), in pure CSS (container
  units and clamp), so there is no measuring in JavaScript and no first-paint jump. Text and buttons are
  placed in it with `ImageAnchor` and sized in `cqw`.
- 2026-12-12: While the landing covers the screen, the shared 3D canvas draws only on demand (`SceneCanvas`
  reads `useGateOpen`), so the gate's animation keeps the frame time. It is drawn once on load, ready
  underneath for the hand-over, and runs every frame again once the gate is open.
- 2026-12-12: The "Karibu ndani" plaque could not be clicked with a real mouse or finger: the gate layer is
  fixed with no z-index, so the Arrival chapter's sticky panel (later in the page) was painted above it and
  took the click. (Keyboard and script `.click()` worked, which hid it.) The gate layer is now `z-10`, the
  stage and every `ImageAnchor` take no clicks (`pointer-events: none`), and the plaque's anchor is raised
  above the stage. A real-input browser test (mouse, touch tap, Enter, Space at four screen sizes, with and
  without reduced motion) checks that the button is the element under the pointer and the camera starts.
- 2026-12-12: The gate picture is placed from its top edge instead of being centred on the doorway
  (`CoverFrame`'s `keepBottom`, `gateKeepBottomY` in `content/gateScene.ts`), so the sky above the headline
  is never cropped while the plaque and doorstep always stay on screen. The headline is capped at 6.5vw so
  it never crowds the logo or the ring on tall screens; the header and Skip keep clear of a phone's notch and
  home bar (`viewport-fit=cover` with safe-area padding; zoom stays enabled).
- 2026-12-12: The camera no longer ends on garden-open's framing: it goes on through the doorway until the
  stone ring has passed every edge of the screen. The end depends on the screen's shape, so it is worked out
  on the click (`lib/gateCamera.ts`, pure maths) and driven by one "travel" value (`animations/gateCamera.ts`),
  which "Walk In" carries on. The garden is a deeper plane (`gardenDepth`), scaled a little against the
  camera from the doorway's centre, for parallax. Its own ring sits just inside the wall's as the camera
  passes, which reads as the depth of the arch.
- 2026-12-12: The palms sway with a WebGL2 shader on two small canvases in the stage (`scene/PalmSway.tsx`),
  not CSS: a CSS patch can only slide or skew a rectangle, while the brief asked for a bend about each
  trunk's foot that grows with height and leaves no hole or seam. Each canvas covers only its pair of palms
  and is see-through at its edge, so the rest of the landing stays plain DOM and the closed picture is
  unchanged where nothing moves. The canvases sit on the wall layer, so they move with the camera.
- 2026-12-12: The door leaves painted inside garden-open's opening showed behind the swinging halves (two sets
  of doors). On request, the page now shows prepared copies of garden-open (`scripts/prepare-garden.py`, a
  one-off script run by hand; the original stays untouched): the left leaf's area is rebuilt by mirroring the
  garden beside it, the right leaf's by that garden turned round (so the signpost is never copied), the leaves'
  shadows on the garden are lifted, and the right seam takes its broad colour from the real garden, so no seam
  or halo shows. The stage uses only the opening and its ring, enlarged 2x (`gardenDoorwayCopy` in
  `content/gateScene.ts`, placed by `gardenCopyBox`); reduced motion fades to the whole cleaned picture. A new
  top-level `scripts/` folder holds such asset preparation.
- 2026-12-12: The doors show their thickness: each door half is a small 3D box (`transform-style:
  preserve-3d`) holding its face and an edge strip at right angles along the seam (`doorThickness`). The
  timeline fades face and edge (`${side}-leaf`), not the turning box, because fading it would flatten its 3D.
- 2026-12-12: The palms now shift sideways only (a shear growing with height) instead of turning about the
  trunk's foot; the turn and a diagonal ripple read as circling.
- 2026-12-12: The stage and the garden are `will-change: transform` only while the camera moves (set and cleared
  by the timeline): kept on, the browser enlarged a small drawing of the garden, which made it blurry.
- 2026-12-12: The header shows the Film Sunset logo top left (`public/images/brand/film-sunset-logo-clear.png`, the supplied logo with its white
  background made transparent and the margin trimmed; its
  file and size are content, `content/brand.ts`) instead of the brand name in text. The Tickets button is left
  out of the header for now, on request, against the "always visible" rule; `ui/TicketButton.tsx`,
  `copy.header.ticketLabel` and `content/links.ts` are kept so it can return with one line in `app/page.tsx`.
- 2026-12-13: garden-open.png was replaced on request by a sharper 3072 x 2048 version with no doors painted in
  its opening. It is served as it is, so the prepared copies, their WebP files and `scripts/prepare-garden.py`
  (and the `scripts/` folder) were removed, with `PreparedCopy` and `gardenCopyBox`. The new picture is not an
  exact 2x of the old one (that was 2880 x 1920, and the framing differs slightly), so its alignment was
  measured again by matching the stone ring (`gardenAlignment`: 1.4744x about the doorway's centre, moved
  125.5 px right and 39.5 px up) and checked on screen; the garden sway regions were measured again on it. The
  palms are measured on gate-closed, which did not change.
- 2026-12-13: On request the camera no longer goes through the doorway after "Karibu ndani": it stops a few steps
  back, with the open gate framed by its wall. `lib/gateCamera.ts` works out the stop (`standBackEnd`) from
  `GATE_END_SCALE` in `content/gateSequence.ts` and the ring's outer box (`stoneRing` in `content/gateScene.ts`);
  Walk In then carries on through the doorway (`throughDoorwayScale`). So that the open doors are seen at the
  stop, they now turn to 80 degrees and no longer fade out (before: 95 degrees, then faded); this changes the
  door swing, which the request otherwise asked to keep, because the request also asked for the open doors on
  either side of the opening. On a narrow phone the whole ring only fits by pulling back past the picture's
  edges; the layer behind shows the picture's own sky and lawn edge colours (`--gate-surround`) and the
  picture's top and bottom edges fade into them. The palms are on screen at the stop, so they now sway in every
  gate phase.
- 2026-12-13: On request the beam of light painted along the closed doors' seam was too bright. It is softened
  live, not in the picture: each door half's face carries a strip along its seam edge, a gradient from the
  door's wood colour (`--color-door-wood`) to transparent, 36 gate-closed pixels wide at 60% opacity
  (`seamGlow` in `content/gateScene.ts`, laid out by `lib/doorLayout.ts`). It turns with the door. The gradient
  is a Tailwind class, not a script-built style, because Tailwind only emits a colour token it finds in a class.
  The door swing was also slowed on request, from 1.1 s to 1.6 s.
- 2026-12-13: On request the doors are never fully shut. At rest each half stands `doorsAjarDegrees` (20) open,
  set by `setDoorsAjar` in `animations/gateTimeline.ts` when the gate mounts (`hooks/useGateSequence.ts`), so a
  thin gap shows the garden behind; the swing to open starts from there. It is a still pose, so reduced motion
  keeps it too. 14 degrees was tried first, but the gap was too thin to see anything inside.

- 2026-12-13: On request, every scene, 3D walk, animation and video follows the style pictures in
  `docs/style-references/`: storybook animation that looks almost real, never cartoon or toy-like shapes (see
  docs/design.md, Style references). They live in `docs/`, not `public/`, because they are reference only and
  must never be served. This replaces the Tour spec's "stylized and low-poly" look.

- 2026-12-13: On request the first Tour (modelled, cartoon-like tents, trees and stalls) was discarded with all
  its code and unused assets, and rebuilt from the user's own pictures. Each picture is a 2.5D place: a grid
  pushed back along the picture's camera rays by a 16-bit depth map (Depth Anything V2), so it looks exactly
  like the picture from where it was taken and moving the camera gives real parallax. Plain 3D models were
  ruled out by the request. The garden is garden-open itself, placed from the landing's on-screen picture
  at "Walk In", so the first frame of the Tour is the landing's last.
- 2026-12-13: The pictures are prepared by a build script (`scripts/tour-pictures/`, `npm run tour:pictures`),
  not in the browser: people are found (DETR panoptic, plus boxes measured by hand where it misses) and filled
  in with LaMa; the tents are mirrored so the sun is on the right; depth maps are made and their outlines
  snapped to clean steps; the depth is fitted to metres from two ground patches; the lights are found. The
  originals (with people) live in `assets/tour/`, outside `public/`, so they are never served. Models
  download once into `node_modules/.cache`.
- 2026-12-13: No cut, fade or dissolve between places. Each place's far part opens from the horizon toward the
  camera (its cut) onto the next place, which is drawn behind it (no depth test; drawn far place first).
  Until the walk reaches a place, that place is carried with the camera exactly as it will be seen on arrival
  (`animations/tourPlacement.ts`), because a depth picture seen from behind its own camera shows its edges
  and stretches. Inside each place the camera moves only a few metres for the same reason. Where depth jumps,
  the stretched strip shows the colour from behind the edge, chosen per pixel by comparing its own depth.
- 2026-12-13: The garden picture's rim stays at the wall's distance (so it stays on the wall's opening as the
  camera walks in) while everything inside the doorway is kept at least 14 m away (`openingNearMetres`), so
  the signpost and the near lawn do not smear. Seen from the gate, distance does not change how it looks.
- 2026-12-13: The Tour's light is one value (the walk) blended through `TOUR_LIGHT_KEYFRAMES`, its colours all
  tokens. Each picture is graded relative to its own light (`nativeLightAt`). Continue at the pause goes to
  the ticket link (`links.tickets`). Without WebGL, or with reduced motion, the Tour is four still pictures
  changed with a fade.
- 2026-12-13: Known limits: the tents picture shows tents on one side only, so the walk passes them on one
  side; the cinema grounds were full of people, and the filled-in areas are softer than the rest.

- 2026-12-14: On request ("Phase 1 of the Tour") the picture-based Tour (2.5D places with depth maps, its build
  script and prepared pictures, StillStops) was deleted and replaced by a real-time 3D garden in React Three
  Fiber, built to look almost real: drawn canvas textures for cloth, wood, bark, stone and leaves, wind in the
  vertex shaders, soft PCF shadows, and a post-processing pass of our own (three/addons EffectComposer, no new
  dependency) for bloom, far depth of field, sun shafts, ACES tone mapping, a painterly grade, vignette and grain.
  Only phase one is built: "Walk In" to the mouth of the lantern walk. The landing gate is unchanged.
- 2026-12-14: The hand-over: the Tour's first frame is garden-open itself, drawn by the final post pass over the
  3D garden, masked to the doorway and grown as the camera walks in. The 3D layout (signpost, path, tents, big
  tree) was measured from the photo so the two line up. The photo grows as if it stood 13 m away (the signpost
  and stones the eye follows) and fades out between 0.3 and 3 m walked; the camera keeps the gate's exact tilt
  until then, so the two only grow together and never slide apart. The CSS gate wall follows the 3D camera and
  is promoted to its own layer while touring (`will-change: transform`), which doubled the frame rate there.
- 2026-12-14: One value from 0 to 1 drives the walk: camera (`TOUR_CAMERA_KEYS`), sun (`SUN_KEYS`, right to left
  and sinking), light (`TOUR_LIGHT_KEYS`) and lights switching on in turn. Scrolling sets the goal both ways; left
  alone it walks on by itself; Skip glides to the end. Reduced motion (or no WebGL): one still of the end frame
  (`public/images/tour/phase-one-end.jpg`, rendered from the scene) with a simple fade.
- 2026-12-14: The world is built and its shaders compiled while the visitor is at the open gate (the "inside"
  step), not at "Walk In", because compiling during the walk froze it for seconds on weak GPUs. The still parts
  of the tents and signpost are merged into one mesh per material (`lib/tourStaticBatch.ts`), which cut draw calls
  from about 1,500 to under 300. Phones get fewer grass blades, no shadows, no MSAA and fewer shaft steps, and the
  drawing resolution steps down when frames run slow (`animations/tourResolution.ts`).
- 2026-12-14: Known limits: the photo hand-over is a short blend while walking through the doorway, so the eye
  can catch a soft double image at its middle; on a weak laptop GPU (Intel HD 520) the desktop walk runs at about
  19-33 fps, phone size 35-60 fps. The end has no next action yet (the Tickets button is paused).

- 2026-12-15: On request the 3D garden Tour was deleted (all of `scene/tour/`, the tour animations, lib helpers,
  content, the 3D canvas and `sceneTunnel`, its tokens, pictures and texture script) and replaced by one short
  handheld move made from five still pictures (`public/tour/`): a dolly into each and a turn onto the next, 7 s in
  all (`DOLLY_SECONDS`, `TURN_SECONDS` in `content/tourMove.ts`), one progress value p driving it. It plays by
  itself at "Walk In"; any scroll, swipe, key or mouse drag takes over and scrubs it both ways; Skip glides to the
  end. It is drawn with CSS transforms on `next/image` pictures (unoptimised, so served as delivered), an SVG blur
  during turns, and soft-light colour layers for the light. React Three Fiber stays installed but unused.
- 2026-12-15: Choices made where the request left room: each picture is drawn with object-fit: cover, placed so its
  push point is as near the centre as covering allows (`lib/coverFocus.ts`), so on narrow phones the camera still
  walks toward the right thing; the zoom keeps that point still on screen. The outgoing picture's extra push in a
  turn eases out (carrying the dolly's speed) while the sideways turn eases in and out, so the walk never stops.
  The light blends two soft-light layers (golden fading out, dusk fading in) rather than one mixed colour. With
  reduced motion the stage shows the end frame, still, fading in over the gate. "Karibu ndani" and Continue sit
  on the existing text card. The landing's last frame (garden-open) gives way to 01-gate on the same frame.
- 2026-12-16: On request the five-picture Tour was deleted (TourChapter, TourStage, tourCamera, tourStage,
  tourPlayer, tourComplete, useTourMove, tourMove, types/tour.ts, lib/coverFocus.ts, its tokens and pictures) and
  replaced by the walk-in: one 6 s take from `01-gate-cutout.webp` over `02-tents-dusk.jpg`, reproducing the
  approved prototype `public/tour/prototype-reference.html`. Placement: WalkInChapter (chapter), WalkInStage
  (scene), walkInFrame / walkInPlayer / walkInComplete (animations), useWalkIn (hook), walkIn.ts (content). The
  journey step is now `walkIn`. Choices: the warm, dusk and vignette layers sit over both pictures as the request
  states (in the prototype their stacking left them under the pictures); the smoothing is per frame as in the
  prototype; the walk-in section is 5 screens tall (the prototype's 500vh); a Skip button and reduced-motion end
  frame are kept from the clarity rules; "Karibu ndani" and Continue use the existing text card and ActionButton.
- 2026-12-16 (later): On request ("one continuous video from the gate, in the same grounds, no transition") the
  walk-in no longer switches to the gate cutout: clicking "Walk In" swapped the landing's view for a different gate
  picture with a tent behind it, which read as a cut. Now the landing's own layer is the camera: the walk passes
  through the gap between the open doors (measured on screen: garden-open x 1088 to 2031), hides the wall and doors
  only once they are out of frame, turns across garden-open's lawn and walks to its blurred tents, where tents-dusk,
  matched onto those tents, comes sharp under the moving camera. Choices: the path is four keyed views joined by a
  monotone cubic (`lib/monotoneCurve.ts`) so it never zooms back out or stops between keys; the dusk layers are
  plain see-through colour (blend modes cannot reach the landing from another fixed layer); the stage
  (`WalkInStage`) stays a scene file and only draws over the landing; the landing layer is found by
  `data-gate-part="layer"`. With still pictures, the tents' arrival is a short, position-matched focus-in while the
  camera moves; a true one-shot would need a video or a matching set of frames. The gate cutout and the prototype
  stay in `public/tour/`, unused.

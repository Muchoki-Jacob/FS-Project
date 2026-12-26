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
  moved as the camera) and its layers GardenView, GateDoor and GateWall. `KaribuNdaniStage` is laid over
  the landing after "Walk In" (the video, the stills), built from ExperienceLayer,
  ExperiencePicture and ExperienceVideo.
- `src/components/ui/`: Header, TicketButton, ScrollCue, TextCard, GateButton,
  SceneHeadline, CoverFrame, ImageAnchor, BackdropImage, BrandReveal, ActionButton (SoundToggle to come).
- `src/animations/`: one timeline per chapter, plus scrollEngine and easing. The gate also has
  gardenSway (the swaying foliage seen through the doorway). After "Step In": walkHandOver, karibuNdaniPlayer, stillsSequence, videoFrames, sunsetLight, sunPainter, skyReader, walkInComplete.
- `src/hooks/`: useScrollProgress, useReducedMotion, useSectionProgress, useGateOpen,
  useDeviceProfile, useWebGLSupport, usePageVisible, useScrollLock, useEscapeKey, useImagesReady,
  useGateSequence, useGardenSway, useJourney, useKaribuNdani, useLandingLoaded.
- `src/content/`: copy, events, links (the ticket link), brand (the logo file), gateScene (the two landing pictures and
  everything measured from them, including the sway regions), gateSequence (every gate timing), walkVideos (the finished
  walk videos) and karibuNdani (the stills and every timing).
- `src/lib/`: device, WebGL check, gateGeometry and doorLayout (the gate stage's CSS positions),
  percentBox, gateParts (finds the stage's moving parts), the journey store, walkFit.
- `src/types/`: shared types.
- `src/styles/`: tokens.css, globals.css.
- `public/`: models, textures, images (the landing's two pictures in `images/landing/`), `experience/` (the finished
  walk videos and the two reduced-motion stills), fonts, audio.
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
- 2026-12-17: On request (`karibu-ndani/BUILD_PROMPT.md`) the walk-in was removed (WalkInChapter, WalkInStage,
  useWalkIn, walkInFrame, walkInDraw, walkInPlayer, walkInView, monotoneCurve, content/walkIn.ts, its tokens,
  `public/tour/`, START-HERE.md, JourneyScrollCue and the journey's `atEnd`). A backup is on branch
  `backup/walk-in-attempt`. After the user's OK the pause at the open gate, the brand text and "Walk In" stay;
  "Walk In" now plays the delivered video. Placement: KaribuNdaniChapter (chapter); KaribuNdaniStage,
  ExperienceLayer, ExperiencePicture, ExperienceVideo (scene: one layer each); backdropHandover, karibuNdaniPlayer,
  stillsSequence, blurredCopy (animations); useKaribuNdani, useBackdropHandover, useBlurredCopy, useLandingLoaded
  (hooks); doorwayMatch (lib); karibuNdani (content); types/karibuNdani. walkInComplete keeps `onWalkInComplete`.
  Choices: the video's first frame is the backdrop during the pause, so "Walk In" starts the video on the very frame
  on screen (no jump); the swap from the landing happens as the camera stops, with the first frame laid over the
  landing's doorway (matched on the ring) and then settling. The stage sits at z-12 between the landing (z-10) and
  the brand text, which moved from z-10 to z-14 (no visible change on the landing). Nothing scrolls any more, so the
  journey-wide scroll cue was removed (ScrollCue stays in ui/ for later). The blurred fill behind a portrait frame is
  a 64 px canvas copy of the video (cheap) rather than a second video. The experience only mounts 1 s after the
  page's load event, so the landing never waits for it.
- 2026-12-17 (later): On request, fixes after review. (1) Only one gate: the video's first frame no longer replaces
  the landing at the pause (it showed a second, different gate); backdropHandover, useBackdropHandover, doorwayMatch
  and first-frame.jpg, last-frame.jpg and gate-open.jpg were removed. (2) The camera's stop keeps the whole stone
  ring below the brand text (`standBackEnd` takes the text's lower edge, measured at the click from BrandReveal's
  `textRef`); on a laptop it never pulls back past the picture's edges (that showed bare colour bands), so the
  ring's base may run off the bottom instead; the brand title shrank to at most 5.5 rem and sits a little higher
  so the arch fits on a 16:10 laptop. (3) "Walk In" walks the landing's whole layer (found again by
  `data-gate-part="layer"`) through the doorway (`animations/walkInPush.ts`, maths in `lib/walkInView.ts`), then
  the video blends in from 4.75 s; a door edge left in that frame is cropped by drawing the video 6% larger from its
  right edge. (4) The video holds at 12 s (watched every frame, as `timeupdate` is too coarse). (5) The header is
  now `chapters/JourneyHeader.tsx` (a journey-wide piece, like the old scroll cue), giving the logo a soft light
  backing after the landing. (6) Blank page: the gate stayed hidden over its two surround colours while its script
  waited for both landing pictures (19 MB together) or never ran at all; the dev log shows the page failing to
  build for a while during the previous change (a missing module), and a load then never hydrates. Now the gate
  shows once its pictures are ready or after 5 s at the latest (`gateAppearLongestWait`), and a CSS animation
  shows it after 8 s even without scripts. Reduced motion and a failed video use tents.jpg and arch-tunnel.jpg
  over the landing. (7) Reduced motion: the garden still now only covers the opening step; behind it the stage is
  set straight to the same stop (doors open), so the calm version frames the arch below the text too.
- 2026-12-17: On request the garden behind the gate is now `public/images/landing/grounds-open.webp` (2000 x 1333,
  the user's picture of the event grounds), replacing garden-open.png, which was removed. It is the same scene as
  gate-closed: overlaid, the stone rings agree at 0.9349x and (-434, -391.1) (`gardenAlignment`). It has the gate's
  own open doors painted in it, so (1) the doors' swing now ends at 65 degrees (was 80), measured so each swinging
  half lands just over its painted one, and (2) `gardenDepth` is 0: those painted doors belong to the wall, and any
  parallax would slide them out from behind the real doors. No sway regions (nothing near enough to move). "Walk
  In" aims at the middle of the doorway on the horizon (`walkInAim`, grounds-open pixels).
- 2026-12-17: On request the doors no longer darken as they swing open (`doorShadeMax` 0, was 0.6), so they stay as
  bright as in the grounds picture. The shade layer is kept, so a darkening can come back by changing that one value.
- 2026-12-17: On request "Walk In" now follows the user's clip `public/experience/karibu-ndani-arch.mp4` (11.97 s,
  1920 x 1080), replacing karibu-ndani.mp4 (still in `karibu-ndani/video/`) and its 4.75 to 12 s part. The clip's
  first frame is grounds-open itself (matched on 2,834 of 2,839 points), so instead of walking the landing's layer
  to hide the gate and blending in later, the clip is laid exactly over the landing and plays from its start
  (`animations/videoHandOver.ts` replaces `walkInPush.ts`; `lib/walkInView.ts` now holds its maths). Its camera
  was measured frame by frame on the wall (`videoCameraTrack`): still until 0.5 s, then straight in. The landing
  follows that camera, so it continues the clip's picture round the frame while the frame grows to the screen.
  On portrait screens the frame first kept its landing size rather than shrinking to show the whole frame (that read
  as the camera pulling back); since 2026-12-17 it ends across the screen's width, on request (see below). `walkInAim`, `videoTrimScale` and the push and
  blend timings are gone. The reduced-motion stills stay (they show the same tents and hedge arch).
- 2026-12-17: On request the walk-in was smoothed. (1) Entrance: the frame's growth now follows the clip's own zoom
  instead of its own timed ease, which had surged against the clip's acceleration ("bouncy"). (2) The turn: the clip
  itself stalls, jumps ~50 px in one frame at 5.93 s and lurches right (measured frame to frame). It is used as
  delivered: the page moves each frame by a measured correction (`animations/videoSteady.ts`, table in
  `content/karibuNdaniSteady.ts`, its own file as it is long), applied on requestVideoFrameCallback so the correction
  meets its own frame (a screen-refresh loop where that is missing). A frame the browser skips keeps the previous
  correction for that one frame. (3) The end: the clip brakes from 8.7 s by its playback rate and stops at 9.7 s,
  further back than its own end (11 s), so the tunnel entrance is clear. A hidden Browser pane throttles the page, so
  timing checks were made with it in view.
- 2026-12-17: The first "Walk In" was shaky and the doors visibly changed. (1) The swinging doors (65 degrees, a
  little wider than the painted ones) were swapped for the clip's painted doors at "Walk In"; now they fade into the
  painted doors over the last 0.6 s of their swing (`doorsSettle`), so the landing at rest already is the clip's
  first frame. (2) The first play warmed the decoder and fetched as it went, and the hand-over followed
  `currentTime`, which jitters as playback starts. Now the clip is downloaded in full as a local blob
  (`hooks/useFullyLoadedMedia.ts`), warmed up unseen (`primeVideo`), and the hand-over and the steadying move on
  each shown frame (`animations/videoFrames.ts`); the frame and the landing are ready-drawn layers while moving and
  the frame's soft edge is set once. Checked on a first run: every frame shown in order, about 33 ms apart.
- 2026-12-17: On request, a sunset over the journey. It is drawn as light over the pictures (`SunsetSky` in
  `components/scene/`, as it spans the landing and the clip; driven by `animations/sunsetLight.ts` through
  `hooks/useSunset.ts`, data in `content/sunset.ts`), so the delivered pictures and clip stay untouched. It lives in
  KaribuNdaniChapter, which owns the clip it follows. Its layers have no wrapping element of their own
  (display: contents): a fixed wrapper made its own isolated group, so the blend modes only mixed the light with
  itself and it lay milky over the scene.
- 2026-12-17: On request, the sun always sits behind every object. The pictures are flat, so the open sky was
  measured from them once (a scratch script, not shipped) and stored as data in `content/skyOutlines.ts`: per-column
  outlines, the clip's as two hex digits a column to stay small. `lib/skyOutline.ts` is the pure maths (fit, stack,
  clip path), `animations/sunMask.ts` the per-refresh loop (later the same day replaced by `skyReader.ts` and
  `sunPainter.ts`, see below). The pictures name their outline with a
  `data-sky-outline` attribute (`GateWall`, `ExperienceVideo`, `ExperiencePicture`), and each fading layer is tagged
  `data-experience-part="layer"` so its opacity says whether it shows. The sun and afterglow now sit inside one
  "light" layer blended by screen as a whole, so one clip path cuts both.
- 2026-12-17: The sun is painted on a canvas instead of moved as styled elements: a large glowing element moved and
  masked every frame made the walk skip frames. `lib/sunDrawing.ts` draws it (pure), `animations/sunPainter.ts` runs
  it each refresh with `animations/skyReader.ts`, which reads where the sky is on screen. Its colours stay in
  tokens.css (read once; new `--color-sun-low-core` and `--color-afterglow`), its ring shapes are data in
  `content/sunset.ts`; the old CSS gradient tokens (`--sun-high`, `--sun-low`, `--sunset-afterglow`) are gone.
- 2026-12-17: On request, the arch tunnel is centred when the walk stops (a glide and 30% enlargement of the frame,
  `videoArrival.ts`). Replaced the same day, below.
- 2026-12-17: On request, the walk ends on the clip's own stopping frame, the whole arch tunnel in view, with no
  transition: `videoArrival.ts` and `arrivalFraming` are gone. (A version that laid arch-tunnel.jpg over the clip's
  arch and glided it back was built and removed the same day: the user wants no second picture at the end.)
- 2026-12-17: On request, a phone shows the walk's whole frame: the portrait hand-over ends across the screen's width
  (it kept the landing's size, which cropped the sides). The sun is placed in that frame's own sky on a portrait screen
  (`skyReader` returns the scene with the sky depth), so it no longer shows in the blurred band.
- 2026-12-17: On request, the sun sets toward the bottom right and never drifts left (the diagonal toward the lower
  left read as setting south-west, then turning back).
- 2026-12-18: UX fixes on request. (1) The doors: `doorsOpenDegrees` 68 (was 65), measured on the painted doors' inner
  edges, and `doorShadeMax` 0.36 eased with the swing, the painted doors' own shade (one door from start to finish).
  (2) The sun is fixed in the scene: `content/clipPan.ts` (data: the clip camera's turn per frame, measured on the far
  horizon) and `lib/sunPlace.ts` (pure: the sun carried by that turn, then held in the clip's frame); `skyReader` now
  returns the clip as drawn instead of a scene box; the afterglow follows the sun. The sun path starts in the sky's
  top-right corner, clear of all text. (3) The walk covers every screen: the blurred copy and its files
  (`animations/blurredCopy.ts`, `hooks/useBlurredCopy.ts`, the "fill" part and its two tokens) were removed; the
  video's own box is its whole covering frame, so moving the frame shows real picture, never an edge.
  `animations/videoFocus.ts` moves the frame once the hand-over ends (a phone's pan along `videoFocusTrack`, the
  arch's tip kept in view on a wide window: `stoppingArch`), with `lib/smoothTrack.ts` (a Catmull-Rom curve through
  keys) as its pure helper. Stills keep their subject in view with a `focusX` each. (4) Dusk is soft-light instead of
  multiply, so highlights are never dimmed. (5) The end card sits low over the path on a phone and low on the left on
  wider screens; Continue is 48 px. (6) The logo's light pool became a frosted plate plus `--logo-outline`; the brand
  title lost its dark pool for a warm `--text-shadow-lift`; "Walk In" sits under the doorway; Skip (QuietButton) is
  44 px with a key hint (`skipKey` in copy); PlaqueButton has `inviting` (a breathing glow, still with reduced
  motion). (7) The 7 to 8 s haze is in the clip itself, left as delivered.
- 2026-12-18 (follow-up, on request): the logo is back to its soft light pool (`--logo-backing`); the frosted plate and
  `--logo-outline` were removed. `videoFocus` now moves the frame on every screen refresh from the clip's running
  time with a gentle follower, not per video frame (sparse frames while braking made the phone's stop shaky). Short
  page stalls were also seen in the dev pane at random moments of the stop, whether or not the braking changed the
  playback rate every refresh, so the braking is unchanged. A "golden" sky layer (`SkyPart`, `--sunset-golden`,
  `sunsetKeys.golden`) gives the golden-hour light on entering the field.
- 2026-12-18 (phone stop, on request): the phone's pan (`videoFocusTrack`) and the wide window's slide now finish
  before the clip brakes, so the frame holds still through the slow-motion stop (a pan gliding under slow-motion
  frames read as shaking). The light layers were made lighter: the washes in one blended group (`SkyPart` "washes"),
  idle layers switched off, and `skyReader` caching its picture list (`RELIST_EVERY`).
- 2026-12-18 (sunset by stages, on request): the even dusk wash is replaced. The sky's own colours get a canvas
  (`SkyPart` "tint", `animations/skyTintPainter.ts`, drawn by `lib/skyTintDrawing.ts`); it and the sun now share one
  refresh loop and one sky mask (`animations/skyPainter.ts`, `lib/skyMask.ts`, `lib/skyCanvas.ts`), so the open sky
  is read and masked once. The evening grade is an SVG filter in `SunsetSky`, laid by `sunsetLight.ts` on the stage
  (`ExperiencePart` "stage", the KaribuNdaniStage root). Its strengths and the sky's colour stops are content
  (`content/sunset.ts`, `eveningGrade`, `skyTint`); the colours are tokens (`--color-sky-tint-*`).
- 2026-12-18 (arch whitening, on request): the sky's colours get their own, wider mask (`SkyFrame.tintSky`,
  `lib/skyMask.ts` `bleedSky`) while the sun keeps the measured one; the evening grade's filter gains a colour matrix
  (`SkyPart` "pale") driven from `content/sunset.ts` (`paleDim`, `paleWarm`). Check pictures go in
  `.claude/arch-check/`, which is not served or shipped.
- 2026-12-18 (doors, walk-in start, logo glow, hedge top; on request): `components/scene/DoorLift.tsx` lifts the open
  doors painted in a picture (light laid over it, the pictures untouched); it lives in `GardenView` and in
  `ExperienceVideo` (the clip's, `ExperiencePart` "lift", moved and let go by `animations/videoHandOver.ts`). The door
  outlines are content (`paintedOpenDoors` in `content/gateScene.ts`, garden pixels); `lib/polygonClip.ts` places a
  measured shape over its picture, `lib/gateGeometry.ts` gains `fromGardenPixel`, `lib/walkInView.ts` gains
  `gardenToVideo` and `cameraTransform`. The doors' shade layer and `doorShadeMax` are removed. The logo's dusk glow is
  driven by the sunset through a CSS custom property (`--logo-dusk`, set by `sunsetLight.ts`), so the header stays
  content-free; the hedge-top dusk is a new sky layer (`SkyPart` "shade").
- 2026-12-19 (into the tunnel and the hero, on request): the walk no longer stops at the arch under the "Karibu
  ndani" card; `videoPart` plays to the clip's end, and `archMoment` keeps the arch's moment for the sunset (dusk at
  9.7 s) and the wide window's framing (by 8.7 s). The dive is `animations/tunnelDive.ts` (a transform on the stage,
  which already carries the evening grade's filter) with `tunnelDive` in `content/karibuNdani.ts`; it calls
  `onWalkInComplete` mid-push, so the hero dissolves in over the moving tunnel. The journey gains the step "hero" (`enterHero`,
  called by `onWalkInComplete`); `atEnd`/`markAtEnd` and `holdVideoFocus` are removed as unused. The walk stays
  mounted under the hero (its phase holds "end"), so nothing behind the hero changes while it fades in. The hero is
  `components/chapters/HeroChapter.tsx` (fixed, z-15, under the header), with `scene/HeroBackdrop.tsx` (a cover box
  the photo's exact drawn size, by container query units, so each bulb's glow sits on its bulb) and
  `scene/Fireflies.tsx`; data in `content/hero.ts`, wording in `copy.hero`, per-item motion in
  `animations/heroSparkle.ts`, keyframes in `styles/globals.css`, colours in tokens; the photo in
  `public/images/hero/`. It is a fixed screen for now; scrolling comes with the sections after it.
- 2026-12-19 (later, on request): the golden lantern-light screen between the tunnel and the hero is removed
  (`TunnelGlow.tsx`, `--tunnel-glow` and `ExperiencePart` "glow" deleted). The hero now dissolves in over the push and
  arrives moving forward (`hero-arrive` in `styles/globals.css`), so the change is hardly noticed.
- 2026-12-19 (the hero's words, on request): no title; one opening line, three moment cards and a private-screenings
  line. The card is `components/ui/MomentCard.tsx` (content-free: photo, title, line, tilt, delay); the photos and
  tilts are `heroMoments` in `content/hero.ts`, the wording `copy.hero.moments`, the stagger `heroTimings`. The dim is a
  token (`--hero-dim`) laid over the backdrop, so the bulbs keep glowing under it.
- 2026-12-19 (hero rework, on request): the hero photo is the night session (`night-session.webp`), its bulbs and
  screen measured again in `content/hero.ts`. `HeroBackdrop` holds the photo still and carries the dim itself, with the
  screen (the same photo cut to the screen with clip-path, brightened) and the bulbs above it; it is mounted from the
  start (hidden, loaded eagerly) so the handover never shows black. `Fireflies.tsx`, the drift, the arrival zoom and the
  screen flicker are removed; `heroSparkle.ts` keeps only the twinkles. The private screenings became the fourth
  `MomentCard` (which gains `accent` and an optional action), with `ActionLink` (new, `components/ui/`, with a "light"
  surface using `ACTION_ON_LIGHT_CLASS`) and `links.contact` (placeholder). New card photos get new file names, so a
  browser's cached copy of an old photo is never shown.
- 2026-12-19 (hero wording and cards, on request): no photo is replaced: five moment cards, all the user's photos
  (the daytime crowd photo, my own pick, is out). The coloured card frames and photo tone are removed (`accent`,
  `--moment-paper`, `--moment-tone`); the cards are plain cream again, their pictures arched. The cards lie in one grid
  on every screen (six columns, each card two, the fourth starting at the second), replacing the phone's sideways row;
  on a phone `MomentCard` shows only its title and the chapter puts "Talk to us" under the grid. The hero's words are a
  headline and a story (`copy.hero.headline`, `.story`). The sunset night glow is two tokens
  (`--night-glow-sky`, `--night-glow-horizon`) meant for every page after the hero; `--hero-shade` is removed.
- 2026-12-19 (hero cards on a curve, on request): the cards sit on one sideways-scrolling row whose curve is set per
  card from its distance to the middle (`animations/momentArc.ts`, run by `hooks/useMomentArc.ts`, numbers in
  `heroArc`). The arched pictures and the 3-then-2 grid are removed (the "curve" asked for was the row, not the
  pictures). "A night of your own" and its photo are removed on request; "Talk to us" moves under the story with
  `copy.hero.privateLine`. `chatting-in-camp-chairs.jpg` stays in `public/images/hero/moments/`, unused, in case it
  is wanted back.
- 2026-12-19 (hero words, on request): `copy.hero.headline` is now two parts (`lead`, `glow`) so the component can set
  the promise in the sunset's colours without holding wording; `storyLead` is the "Picture it" label. `ActionLink`
  gains a third surface, "glow" (`ACTION_GLOW_CLASS`), the warm invitation over a night scene, kept apart from the
  ticket button's own colour.
- 2026-12-21 (hero words, on request): `copy.hero.story` is one paragraph split into parts, so its key phrases can be
  gold (`ui/StoryParagraph.tsx`). `privateLine` became `privateQuestion`, shown before the action in
  `ui/InviteCard.tsx`. The headline is its own grid row on a wide screen, across both columns.
- 2026-12-21 ("Watch it come alive", on request): a new chapter, `components/chapters/ComeAliveChapter.tsx` (fixed, z-16,
  over the hero), with `scene/CrowdBackdrop.tsx`, `scene/ScreenPicture.tsx` (what plays on the big screen; the videos
  will go there), `ui/GlideBar.tsx` (the places; it replaced `LightString.tsx`, the string of lights, on request the same day) and `ui/ChoiceCard.tsx` (the parts). `scene/Bulbs.tsx` is shared with
  the hero. Data in `content/comeAlive.ts`, the move's numbers in `content/comeAliveMotion.ts`, wording in
  `copy.comeAlive`, types in `types/comeAlive.ts`, photos in `public/images/come-alive/`.
- 2026-12-21 (the scroll begins): the page is locked up to the hero and scrolls from there. The journey gains the step
  "comeAlive" (`reachComeAlive`; `isPastWalk` covers both it and the hero). The move finds its parts by attributes
  (`data-leaves`, `data-camera`, `data-big-screen`, `data-arrives`, `data-order`), so sections hold no motion maths. The
  scrollbar is hidden, as it would nudge the scene when the page unlocks; "Keep scrolling" (`ui/KeepScrolling.tsx`) is the cue.
- 2026-12-21 (videos on the big screen): `scene/ScreenVideo.tsx` with `hooks/useScreenVideo.ts` plays a choice's video, listed
  in `choiceVideos` (`content/comeAlive.ts`), files in `public/videos/` served as delivered. A clip names the part of its
  frame that holds the picture, so a tall phone video fills the wide screen without its black bands. It is only fetched
  when pressed, starts with sound (silent if the browser refuses), and stops when its section or the tab is left.
- 2026-12-21 (a video's cover): each clip names its `cover` (`content/comeAlive.ts`), a still in `public/images/come-alive/`.
  `ScreenVideo` shows it while the video loads and fades back to it at the end, under "Watch again", as the interview
  itself ends on a nearly black frame. Pressing a choice still starts its video at once: the cover never adds a press.
  The words on a cover sit at its top, clear of the faces.
- 2026-12-21 (one connected page, on request; replaces the move and the hidden scrollbar above): the next section comes out
  of the hero's screen instead of taking its place, the camera only goes forward, and the snap that carried the page
  through is gone. The page's own scrollbar is `ui/ScrollRail.tsx` with `hooks/useScrollRail.ts`, placed by
  `chapters/JourneyScrollRail.tsx` from the hero on. It lies over the scene; the browser's own stays hidden, as it would
  take width and nudge the scene when the page unlocks. `ComeAliveChapter` no longer has `data-camera`; it has `data-edges`.
- 2026-12-21 (straight into the screen, on request; replaces the growing section just above): the zoom fills the window with
  the hero's screen, the hero fades off, then the next section appears at full size. `insideScreen`, `--emerging-edge` and
  `data-edges` are removed.
- 2026-12-21 (straight row of hero cards on a wide screen, on request): `momentArc.ts` leaves the cards in line from
  `heroArc.straightFrom` on; phones and tablets keep the curve.
- 2026-12-22 (the events stage, on request): `chapters/EventsChapter.tsx` (fixed, z-17) with `scene/Spotlight.tsx`,
  `scene/StagePoster.tsx`, `ui/EventMark.tsx` and `ui/EventDetails.tsx`. The move into it is the hero's, so
  `heroToScreen.ts` and `useHeroToScreen.ts` became the shared `animations/intoScreen.ts` and `hooks/useIntoScreen.ts`,
  given the section left, the section reached and a plan. `ComeAliveChapter` has `data-camera`, `data-big-screen` and
  `data-leaves` for it. A section left behind gets `data-covered` rather than a style, as the middle one is reached by
  one move and left by another. `journeyStore` has a new step, `events`; each move only speaks of its own two sections.
- 2026-12-22: the stage's layout and motion are in their own stylesheet, `styles/events-stage.css`: the beam and the
  posters share sizes and registered properties that Tailwind classes would only obscure. Its colours come from tokens.
- 2026-12-22 (ticket page within the site, on request): `ui/TicketWindow.tsx` with `hooks/useModal.ts`, a browser
  `<dialog>`, so focus, Escape and layering are the browser's own. `EventsChapter` places it beside its section, not in it.
- 2026-12-22 (site sound, on request): state in `lib/soundStore.ts` (as `journeyStore.ts`), played by `lib/soundPlayer.ts`,
  outside React so it starts within the visitor's own press. `Header` gets one slot at the right for `ui/SoundButton.tsx`.
- 2026-12-22 ("Reserve your evening", on request): `ui/ReserveButton.tsx` in the header. The wish to go to the events is journey
  state (`heading` in `lib/journeyStore.ts`), so the walk (starts), the page (`hooks/useWayToEvents.ts` scrolls) and
  the events stage (lights the next event on sale) each do their own part. `TicketButton` is now only an event's ticket link.
- 2026-12-22 (simple tickets at the gate, on request): `ui/GateButton.tsx` replaces `PlaqueButton`: a ticket drawn
  live as SVG, its outlines worked out in `lib/ticketShape.ts`. Ticket pictures, an illustrated ticket and a plain pill
  were tried first and removed. "Karibu ndani" is anchored to the picture below the handles (`gateButtonTop`); "Step In"
  stands in the measured way between the doors (`doorOpening`, `lib/doorwaySeat.ts`, `hooks/useDoorwaySeat.ts`).
- 2026-12-22: The Skip button was removed on request (`ui/QuietButton.tsx` with it). Escape still skips, in the same hooks.
- 2026-12-22 (one palette, two fonts, one button, on request): fonts are the site's own files in `public/fonts/`, loaded in
  `app/layout.tsx` with `next/font/local` and named in `tokens.css`. `--color-accent` replaces `--color-ticket`; every main
  button is built from one shared class in `buttonStyles.ts`.
- 2026-12-22 (on request): the landing camera frames the open gate again when the window changes shape (`refit` in
  `animations/gateCamera.ts`, called by `useGateSequence`), so a phone turned sideways shows no bare bands beside it.
- 2026-12-22 (one title look, on request): `ui/TitleWords.tsx` holds the look of every title; each title in `copy.ts` is a
  `Title` (its lead, then the words in the sunset's colours), and the heading around it sets only place and size.
- 2026-12-22 (one zoom through the tunnel, on request): `scrollReady` in `lib/journeyStore.ts` says when the page can be
  scrolled, set by `animations/walkInComplete.ts` once the hero is in (`heroTimings.scrollAfter`). Measuring the page as the
  hero began to show stalled the zoom for about 0.25 s, so the scroll lock, the runways, the scrollbar and the way to the
  events all wait for it. The hero's words and cards are built from the open gate on, unseen and paused.
- 2026-12-22 (the brand over the open gate, on request): "FILM SUNSET" and its line stay flat, as they were. A title tilted back
  and one with solid letters were tried and removed the same day; two rows at different depths were
  previewed and turned down.
- 2026-12-22 (scrollbar fixed): the handle had turned invisible when `--scroll-handle` became a plain colour while still used as an
  image; it is now a background colour. The hero's own inner scrollbar, a still grey bar under it on narrow windows, is hidden.
- 2026-12-22 (a smooth turn and the sun's path, on request; replaces moving the clip on requestVideoFrameCallback): the
  clip jumps 61 px to the right in one frame at 5.93 s. The video itself used to be moved to cancel that, but a move made
  from the page can land a refresh after its frame, most of all on a busy computer, and that was seen as the camera
  shaking. `animations/videoSteady.ts` now draws each frame on a canvas over the clip (3 to 8.2 s) already corrected, by
  the frame's own timestamp. `lib/clipMove.ts` tells the sky how that frame lies. `content/clipPan.ts` had the same jump in
  it (58 px back in one step, so the sun drifted right again at the second tent); it now only ever goes one way.
- 2026-12-26 (the events stage's curtain, on request, after a mock-up): the move into the stage stays `useIntoScreen`; the curtain
  is its own piece on the same stretch of page (`hooks/useStageCurtain.ts`, `animations/stageCurtain.ts`), so neither knows of
  the other. The drawing is pure and in `lib/curtainDrawing.ts`; its shape and timing in `content/eventsStage.ts`. The set's look is in its own
  stylesheet, `styles/stage-curtain.css`, as `events-stage.css` was long already. The pictures in `public/images/events/stage/`
  are cut from the user's picture (sparkles, beams and light pools evened out); the mock-up page was removed.
- 2026-12-26: a section is marked covered as soon as the next one is fully opaque, not at the end of the scroll, as the curtain's
  part of the scroll follows. An event is lit only by a press (`useSpotlight`), no longer by pointing.
- 2026-12-26: a replaced track moves to `assets/audio/` (not served), and the new one gets its own file name, so no browser plays an old saved copy.
- 2026-12-26: the demo is hosted on Vercel's free plan, https://fs-project-nine.vercel.app, built from `main` on GitHub: every push to `main` updates the live site. The free plan is for non-commercial use.
- 2026-12-26: on request (the walk after "Step In" had hitches and a cut across the gate, said many times) the walk is now a finished video, not
  the clip with live effects over it. Correcting, masking, grading and lighting it live asked too much of ordinary graphics, and two pictures
  moved separately never quite matched. This changes the rule that the clip is "used as delivered": the original stays in
  `karibu-ndani/video/`, the tools in `karibu-ndani/finishing/` (its page is kept as `.txt`, so it is never built or served). Added:
  `content/walkVideos.ts`, `lib/walkFit.ts`, `hooks/useWalkVideo.ts`, `animations/walkHandOver.ts`. Removed: videoHandOver, videoSteady, videoFocus,
  tunnelDive, walkInView, clipMove, smoothTrack, karibuNdaniSteady, clipPan and the clip's sky outlines (all in git at `ce6f9b8`).
- 2026-12-26: the opening screen is a `ui/` piece shown by `GateChapter`, which knows when its pictures are ready; `useImagesReady` gained a shortest
  wait. Its movement is in `styles/opening-screen.css`, not `animations/`, because it must play before any script. The logo files are now SVGs made
  from the original PDF (kept in the brand's Drive, not in the repository); the old picture is in `assets/logo/`.
- 2026-12-26: on request each part of the night is a slideshow of 7 photos (`partPictures` in `content/comeAlive.ts`), in the order Cinema, Moments,
  Games, Vendors, Live Performance, Food; Dance is gone. `scene/ScreenSlides.tsx` and `scene/ScreenNote.tsx` replace `scene/ScreenPicture.tsx`,
  `hooks/useSlides.ts` times them, and only the photo showing, the one just left and the next one are in the page, so 42 photos never load at once.
  They are `public/images/come-alive/nights/<part>-<number>.jpg`, cropped to the big screen's shape at 1440 px wide.

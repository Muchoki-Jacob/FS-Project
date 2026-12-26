# Film Sunset Website

## What this project is
Film Sunset is an outdoor cinema brand. We host movie nights in open outdoor
spaces such as rooftops and gardens, under the sunset sky. This project is its
website, built as an interactive 3D experience instead of a normal flat 2D site.

## What the website is for
- Visitors and clients arrive and feel like they have walked into a place, not just
  opened a page. The 3D world and its animation are the point of the site.
- The look and feel is modelled on how Cavyfest works: one scroll-driven world where
  scrolling moves the camera through a journey.
- The main action is simple: get the link to buy a ticket.
- The animation must never get in the way. The visitor should always know where they
  are, what to do next, and how to reach the ticket link.

## Experience rules (clarity first)
- One idea per screen. Only one message on screen at a time.
- The ticket button, "Reserve your evening", stands at the top right beside the sound switch on every screen once the gate is
  open (on request, 2026-12-22; not on the first landing screen, nor on the events stage itself, where each event has its own). Pressed, it carries the visitor to the upcoming events by itself, gliding
  through the sections still ahead (from the gate the whole walk through the grounds plays first, as after "Walk In", then the hero shows a moment), and the spotlight goes to the next event on
  sale, with its "Get your ticket" (`useWayToEvents`). Their own scroll takes over at any moment.
- Always show a scroll cue when the visitor has to scroll to continue.
- No Skip button (removed on request, 2026-12-22); the Escape key still skips the doors and the walk, unseen. Keep any ceremonial transition to 2 to 3 seconds.
- Text must stay readable over moving scenes (contrast panel or dimmed scene behind it).
- Keep browser zoom enabled.
- Respect prefers-reduced-motion with a simpler, calmer version.
- Provide a lighter fallback for weak phones. Cap pixel ratio at 2.

## Brand
- Mood: a calm, chilled garden picnic at golden hour. See docs/design.md.
- Colours and type (on request, 2026-12-22): the site itself uses four colours only: the logo's navy for every dark
  background and for dark words (no brown or plum), sunset orange (`--color-accent`) for action and key words, cream for
  reading, a touch of pink. The scenes keep their own sunset light, and the gate's tickets their wood. Two fonts: Bebas Neue
  (titles, cards, buttons; one weight, never bold or italic) and DM Sans (everything read). Every main button is the same
  orange button with navy capitals (`ui/buttonStyles.ts`), differing only in size. Every title has one look, cream
  with its last words in the sunset's colours (`TitleWords`).
- Style (on request, 2026-12-13): everything built or animated follows the pictures in `docs/style-references/`.
  Take the sunset sky from the rooftop sunset, the calm lake and valley from the swans, the flowers and garden
  details from the ducks with bags, the stone and moss from the gate's mossy wall, and the soft pastel, warm light
  from the duckling and chickens. The feel is storybook animation that looks almost real, never cartoon or
  toy-like shapes. The pictures are for reference only and are never shipped. See docs/design.md, Style references.
- Colours, fonts and spacing live in src/styles/tokens.css so they can be changed in
  one place. Never hardcode a colour or font in a component.
- All wording and event data live in src/content/, never inside components.

## Reference site and concept
- Cavyfest (https://cavyfest.com/) is the structural reference, a live website to open and explore. See docs/reference-cavyfest.md.
- Take from it: a spatial metaphor, scroll as a camera, a restrained palette,
  tactile UI objects, an opening gate with one action.
- Do not copy its branding, copy, illustrations or exact scene design.
- Working idea: you arrive at an outdoor cinema as the sky turns golden, the screen
  lights up, then you choose your night and get your ticket link.
- The Gate chapter (the landing) is built from two final pictures of one scene, never redrawn or
  recoloured: `public/images/landing/gate-closed.png` (the round gate, doors closed) and
  `public/images/landing/grounds-open.webp` (the same gate from closer in, doors open onto the event grounds:
  lawn, tents and a small arch on the horizon). On request (2026-12-17) it replaced the earlier garden picture
  (garden-open.png, with the signpost), which is no longer used. Its own open doors are painted in it; the
  swinging halves end at 68 degrees exactly over them, keeping the closed gate's brightness (on request, 2026-12-18:
  the painted doors, darker in the picture, are lifted on screen to match, in the clip's first seconds too: `DoorLift`), and the picture moves with the wall (no parallax), so only
  one pair of doors ever shows. Both pictures are served as delivered. On
  request (2026-12-13) the near-white light painted along the closed doors' seam is softened on screen by
  a wood-coloured overlay on each door half (`seamGlow` in `content/gateScene.ts`); the file is untouched.
  It must feel like one camera in one scene: no crossfade, cut, flash or slide between the pictures.
  Everything the visitor sees there comes from those images (no placeholder shapes or modelled
  geometry); the headline and brand text are drawn live. The two buttons, "Karibu ndani" and "Step In" (which was
  "Walk In", the name still used in these notes for that step), are simple cinema tickets, small and straight,
  after a picture the user gave: scalloped ends with a round bite, sun rays, a few stars, a coloured end, and no words but
  their own (no arrow). "Karibu ndani" hangs just below the door handles, clear of the stone; "Step In" stands between the
  open doors, touching neither (`useDoorwaySeat`). They are in the gate's wood colours (on request, 2026-12-22; brass plaques, two ticket
  pictures, an illustrated ticket and plain pills were tried and removed).
- After the doors open (on request 2026-12-17, `karibu-ndani/BUILD_PROMPT.md`, revised the same day): there is
  only ONE gate, the landing's own. The camera stops further back than before, so the whole stone arch sits below
  "FILM SUNSET" and its tagline with clear sky between (measured from the text on each screen; on a laptop the
  picture never pulls back past its edges, only the ring's base may run off the bottom). On request
  (2026-12-17) "Walk In" plays `public/experience/karibu-ndani-arch.mp4` (the user's clip, replacing the earlier
  karibu-ndani.mp4) from its start: its first frame IS the open-gate picture, so it is laid exactly over the landing
  (`videoOnGate`) and fades in over 0.3 s while still. As it walks in through the doorway, past the tents and into
  the lantern-lit hedge arch, the frame grows to cover the screen (0.5 to 2.3 s of the clip) while the landing
  around it follows the clip's own measured camera (`videoCameraTrack`), so no edge shows; that growth keeps pace with the clip's own zoom, so the entrance is
  a soft glide. Through the turn toward the arch (3 to 8.2 s) the clip's own camera stalls, jumps in one frame and
  lurches right; on request each frame is drawn on a canvas over the clip, already moved by a measured correction (`content/karibuNdaniSteady.ts`; picture and
  correction as one, 2026-12-22, as a correction made a moment late was seen as shaking), so the path
  is smooth. By 9.7 s the whole arch and the path into the tunnel are in view; on request (2026-12-19) the walk does
  not stop there but plays on, unbraked, to the clip's end at the tunnel's mouth (see "Into the tunnel" below). The clip covers every screen, a phone too (on request, 2026-12-18:
  full screen, no blurred bands): on a narrow screen the frame then pans with the clip's frames to what matters (the
  way through the doorway, the tents, the arch: `videoFocusTrack`), and on a wide window it slides up by 8.7 s
  so the arch's tip stays in view (`stoppingArch`, `archMoment`); the arch is framed on every window shape, from the
  clip's own frame only. As the doors finish opening, the swinging halves fade into the doors
  painted in the grounds picture, so the landing already is the clip's first frame and "Walk In" changes nothing on
  screen. The clip is downloaded in full after the landing has loaded and warmed up unseen, so even the first play
  is smooth. On request (2026-12-17) a sun sits in the top-right sky from the landing on,
  and sets to the lower left during the walk (south-west, never drifting back, on request, 2026-12-22), following the clip's own frames: golden hour, a deep warm glow as it
  sinks, then early dusk by the arch. On request (2026-12-18) it changes stage by stage, as a real sunset does, and
  not evenly over the scene: golden hour (0.5 to 3 s) with a gold light from the sun's side; the sun near the horizon
  (3 to 6 s), the sky deep amber by the sun, rose above, a first lavender at the top; after sunset (6 to 9.7 s) the
  top of the sky blue-violet over an orange-pink band where the sun went down. The sky gets its own colours, only in
  its measured open sky; an evening grade on the clip darkens its dark and middle tones step by step while the
  brightest stay, so the lanterns, fireflies and the tunnel's glow stand out more as evening comes in. Approaching the
  arch it stays a warm early dusk, never drifting to white (on request, the same day): the sky's colours reach right
  up to the hedge and tent tops, the low sun's warm light stays on to the end, and pale things (tent canvas, the
  clip's own haze) dim and warm while the saturated lights keep their glow (`SunsetSky`,
  light laid over the pictures and the clip, which stay untouched; `content/sunset.ts`). The sun is always behind everything (on request, the same day):
  it is drawn only in the open sky, measured in each picture and in every second frame of the clip
  (`content/skyOutlines.ts`), so the wall, palms, doors, tents and hedge stand in front of it. It starts in the
  top-right corner of the sky, clear of the headline and the brand title, and sinks straight down while the turn carries it
  to the left, on screen always down and to the left. On request (2026-12-18) it is fixed in the scene, not on the screen: during the walk it is carried
  with the clip's own turn (`content/clipPan.ts`, measured on the far horizon), held in the clip's frame once that
  covers the screen (`lib/sunPlace.ts`), so it never moves backwards against the scenery; it sinks behind the second
  tent at about 6.7 s, before the arch; dusk is reached at the arch (9.7 s) and holds. On request (2026-12-22) that dusk is the pages' own navy with the sunset left low,
  as from 4 to 7 in the evening: nothing changes as "Step In" is pressed; from 2.3 s the navy comes down from the top little by
  little (`nightfall` in `content/sunset.ts`, `--nightfall`), so the walk ends in the same evening as the hero. Into the tunnel (on
  request, 2026-12-19, replacing the "Karibu ndani" card and Continue that held the walk at the arch): the camera never pauses (on request, 2026-12-22): from 9.75 s, as the clip's own camera brakes, a push into the tunnel's
  glowing middle takes over at the same pace and keeps speeding up, past the clip's end (`tunnelDive`, `animations/tunnelDive.ts`), and
  from 10.7 s the tunnel fades out as the hero dissolves in over it (1.4 s); scrolling is set up only after that, so nothing stalls, through `onWalkInComplete`
  (`animations/walkInComplete.ts`). There is no screen of its own between them: the change should hardly be noticed (a golden
  screen was tried and removed on request, the same day). Escape goes straight to the hero.
  Reduced motion, or a video that cannot play: `tents.jpg` then `arch-tunnel.jpg` fade in over the landing, then the
  hero, without the dive. The video is used as delivered,
  never rebuilt from pictures. After the landing the logo gets its soft light pool behind it (a frosted plate was
  tried and removed on request, 2026-12-18); from about 6.5 s of the walk the pool turns from pale cream to a smaller
  warm dusk glow, so it never shows as a white patch, and over the last second the top of the screen deepens into
  dusk, so pale sky in the hedge's leaves and the haze over it stop glowing white (on request, 2026-12-18). The "Karibu ndani" button breathes a soft warm
  glow to invite the first click (still with reduced motion); "Step In" stands in the doorway. Later chapters may use
  placeholder 3D objects until their art is given.
- The hero, through the tunnel (on request 2026-12-19, designed first on the journey mock-up): a night session,
  `public/images/hero/night-session.webp` (the crowd on hay bales at dusk facing the lit Film Sunset screen under
  festoon lights), held still (no drift, no zoom) under the sunset night glow (below). Only the lights move: each
  festoon bulb twinkles on its own spot in the photo, laid above the dim so they glow out, and the big screen is shown
  bright above the dim, its logo too (`HeroBackdrop`, `content/hero.ts`); with reduced motion the bulbs hold still and
  lit. The photo is in the page from the start, hidden, so it is ready the moment the walk hands over (no black
  screen). It tells the visitor what a Film Sunset night is, never as a "What is" title: a bold headline ("Stay for the
  whole evening.", its promise set in the sunset's colours), a small "Picture it" lead-in and one short
  paragraph (always a paragraph, never a list, on request 2026-12-21; its key phrases in sunset orange) that lets them picture a wholesome evening with their people (vendors with great finds, outdoor games, a
  cozy movie under the stars; in the spirit of the reference site's "a headline, then what they bring"), an invitation card
  that asks first ("Planning a private screening?") and then answers with "Talk to us" (the orange button, glowing) (its link a placeholder in `content/links.ts` until the user gives the real one),
  then four photo cards in the order the night goes (Bring your people; Get comfortable; Play, eat, wander; Then, the
  film; "A night of your own" and its photo were removed on request). The cards are plain cream snapshots, standing
  upright, as tall as each other and evenly spaced; only the one touched or under the pointer tilts (on request, 2026-12-21) (coloured frames, a tone over the photos and arched pictures were tried and removed,
  on request) (`MomentCard`, `heroMoments`, photos in `public/images/hero/moments/`). They sit on one row that
  scrolls sideways: on a wide screen a straight horizontal line (on request, 2026-12-21), always found at its start, "Bring your people" then
  "Get comfortable", each time the visitor comes to the page (on request, 2026-12-22); on a phone or
  tablet a curved track (on request), where each card sinks and turns the further it is from the
  middle, like the rim of a wheel, each a little off the curve by its own amount, opening on a middle card so cards show
  on both sides (`animations/momentArc.ts`, `heroArc`); on a wide screen at the right, its ends
  fading, the headline on one line along the open sky, the story under it at the left and the lit screen clear between them; on a phone under the words, the next card peeking
  in. They rise in one after another. The mouse wheel over the row scrolls the page; pressing a side card brings it to the middle.
- "Watch it come alive", after the hero (on request, 2026-12-21): scrolling on from the hero ("Keep scrolling" at its
  bottom, a button too) slides its words off to the left and its cards to the right while the camera zooms into the lit
  screen, straight ahead until it fills the window; there the hero fades off, and then this section appears at its full size, in
  its place: the crowd in front of the big screen (`crowd-screen.jpg`). (Growing it as a small picture inside the screen was
  tried and removed, on request: it looked like another section coming in at the left.) The two read as one page (on
  request, the same day): the camera only goes forward, with no bounce or easing back, and the scroll alone leads, up and
  down, stopping wherever the visitor stops. The page's own scrollbar, a slim orange handle, shows at the right from the
  hero on. Only a title in words, no instruction line and no scroll cue. Nine places in one glass bar whose orange
  highlight glides to the chosen one (a line of string lights was tried and removed, on request) and
  six plain name-only cards in the background's navy, the chosen one orange; each shows on the big screen. The
  videos come from the user one by one: Spotlight plays the NTV interview (`public/videos/spotlight.mp4`, with sound,
  only its picture band shown; its cover, the directors and the host together, shows while it loads and again when it ends); until the others arrive, a photo or "Video coming soon". The two doors (Mombasa, Nairobi) are
  on hold.
- The events stage, after it (on request, 2026-12-22; the curtain, 2026-12-26, first shown as a mock-up): scrolling on ("See
  upcoming events" at its foot, a button too) goes straight into that screen in the same way, the page goes dark, and a
  theatre stage comes up with its red curtain closed, one lamp shining on "Upcoming events". It is cut out of the user's own
  picture of a red curtain (cloth, tied drapes with gold tassels, gold stage edge, wooden floor; its six lights were
  replaced by one lamp, on request). Scrolling on opens the curtain like real cloth, the title rises, the light comes on,
  and the page ends there: the visitor chooses. Behind the curtain it is the navy of the pages before.
  Every event, past ones too, lies flat on the floor as a round picture, like a book or coaster on a table, its name and
  "sold out" or "tickets on sale" under it, a soft orange light breathing around it. Pressing one (pointing is not enough)
  turns the lamp to it and its poster stands up in full with its details and "Get your ticket", or
  "Sold out". The others wait at the side, only a little dim and soft, with just their name, so "sold out" never shows
  near another event's ticket button. Scrolling back lays them down and closes the curtain. "Reserve your evening" opens the
  curtain by itself and lights the next event on sale. Events: `content/events.ts` (each with its own ticket link, kept in `content/links.ts`). The ticket
  page (Hustle Sasa) opens over the stage (half of a laptop's screen, at the side away from the poster; all of a phone's), with "Open in Hustle Sasa" at its top (`TicketWindow`).
- Sound through the whole site (on request, 2026-12-22): a round djembe drum icon at the top right turns it on and off on
  every screen (on request, chosen on a mock-up over a nyatiti and a mbira): small, orange, tapping and giving off waves while the
  sound plays, grey with a line through it when off. It begins softly with the visitor's first press ("Karibu ndani"), as browsers allow none before; turned off, it stays
  off on later visits. It waits while a video with sound plays on the big screen and while the tab is hidden. The sound
  is the user's track (`public/audio/evening-track.mp3`, given 2026-12-26, `content/sound.ts`), for the local site for now: they may replace it with
  music of their own, and its rights must be settled before the site goes live.
- The sunset night glow (on request, 2026-12-19) is the look of the hero and of every page after it: night darkness
  from the top and a warm sunset glow (orange into rose) low along the horizon, laid over the page's photo
  (`--night-glow-sky`, `--night-glow-horizon` in tokens), the lights in the photo kept glowing and noticeable.
- The landing is never left blank: it shows once its pictures are ready, or after 5 s at the latest, and a CSS
  fallback shows it after 8 s even if the page's scripts never run (a failed or very slow load).

## Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS
- React Three Fiber + drei for 3D (installed; nothing uses it at the moment)
- GSAP ScrollTrigger for scroll animation

## Architecture
Goal: clean code that a new reviewer can read and understand quickly. Every file has
one job. Before writing code, decide where it belongs using the map below.

### Folder map
- `src/app/` : routes only. Thin files that assemble things. No logic.
  - `layout.tsx` : root layout, fonts, metadata.
  - `page.tsx` : the home experience. Only lists the chapters in order.
  - Extra pages (for example `events/page.tsx`) get their own folder, only when needed.
- `src/components/chapters/` : one file per story chapter (`GateChapter.tsx`, the landing; `KaribuNdaniChapter.tsx`,
  the walk and video after "Walk In"; `HeroChapter.tsx`, the hero through the tunnel; `ComeAliveChapter.tsx`, "Watch it come alive"; `EventsChapter.tsx`, the events stage; `JourneyHeader.tsx`, the header across the journey; `JourneyScrollRail.tsx`, the page's scrollbar from the hero on). A chapter combines scene pieces, a text card and its scroll
  range. Chapters hold no raw animation maths.
- `src/components/scene/` : 3D objects only, one object per file. The landing gate is one CSS 3D stage,
  `GateStage.tsx`, and its layers (`GardenView`, `GateDoor`, `GateWall`, `PalmSway` for the palms' canvases,
  `DoorLift` for the painted open doors lifted to the closed gate's brightness, in the grounds picture and the clip);
  moving it is the camera. `SunsetSky.tsx` is the sun and the evening light over the whole journey.
  `KaribuNdaniStage.tsx` is laid over the landing after "Walk In": the video and the
  reduced-motion stills, each an `ExperienceVideo` or `ExperiencePicture` in an `ExperienceLayer` (fades; the frame
  covers every screen). The hero's `HeroBackdrop.tsx` (its still photo, dimmed, the big screen bright and the bulbs
  twinkling above the dim); `CrowdBackdrop.tsx` (the crowd at the big screen), `ScreenPicture.tsx` and `ScreenVideo.tsx` (what shows on it) and
  `Bulbs.tsx` (a photo's twinkling bulbs, shared). The events stage's `Spotlight.tsx`, `StageLamp.tsx`, `StageCurtain.tsx` (cloth, drapes, front edge) and `StagePoster.tsx`.
  No page text and no scroll logic.
  Moving objects get their motion as a prop built in `animations/` (see docs/architecture.md).
- `src/components/ui/` : flat 2D interface pieces (`Header.tsx`, `TicketButton.tsx`, `ReserveButton.tsx` for the header's way to the events,
  `ScrollCue.tsx`, `TextCard.tsx`, `GateButton.tsx` (the gate's simple ticket), `DoorwaySeat.tsx` (stands it between the open doors), `SceneHeadline.tsx`,
  `CoverFrame.tsx` and `ImageAnchor.tsx` for placing things on spots in a picture that covers
  the screen, `BackdropImage.tsx`, `BrandReveal.tsx`, `ActionButton.tsx` for a scene's main next step such as
  Continue, `MomentCard.tsx` for a moment of the evening as a photo card that tilts when touched, `TitleWords.tsx` for the words of every title, `StoryParagraph.tsx` for a short story with
  orange key phrases, `InviteCard.tsx` for a question answered by an action, `GlideBar.tsx` for choices in one glass bar with a gliding highlight,
  `ChoiceCard.tsx` for a plain name-only choice, `KeepScrolling.tsx` for the scroll cue as a button, `ScrollRail.tsx` for the page's own scrollbar, `EventMark.tsx` and `EventDetails.tsx` for an event on the stage, `TicketWindow.tsx` for the seller's ticket page within the site, `SoundButton.tsx` for the sound switch). Reusable and content-free.
- `src/animations/` : all scroll and motion logic. One file per chapter timeline
  (`gateTimeline.ts`, with `gateCamera.ts` for the landing camera's move to its stop in front of the open gate) plus shared
  helpers (`scrollEngine.ts`, `easing.ts`). Ambient motion lives here too (`gardenSway.ts`, the garden's
  swaying foliage; `palmSway.ts` and its GPU program `palmSwayShader.ts`, the palms above the gate's wall).
  After "Walk In": `videoHandOver.ts` (lays the clip's first frame over the landing and grows it to the screen while
  the landing follows the clip's camera), `videoSteady.ts` (draws each frame with its correction through the turn), `videoFrames.ts` (a callback for each new frame
  shown, used by both), `sunsetLight.ts` (the sun's place, the golden and warm light and the evening grade at each point of the sunset),
  `skyPainter.ts` (each refresh, reads the open sky once and hands it to `skyTintPainter.ts`, the sky's own colours,
  and `sunPainter.ts`, the sun, both painted on canvases only in the open sky), `skyReader.ts` (where open sky is on screen now, and the clip as drawn),
  `videoFocus.ts` (once the clip covers the screen, moves its frame to keep what matters in view: a phone's pan, the
  arch framed; every screen refresh, gently following the clip's running time; both moves are done by 8.7 s, so the
  frame holds still as the walk goes on into the tunnel),
 `karibuNdaniPlayer.ts` (cues the clip, plays it once
  it can play through, to its end), `tunnelDive.ts` (the push into the tunnel and its rising light), `stillsSequence.ts`
  (the stills on a timer), `walkInComplete.ts`
  (`onWalkInComplete`, called as the walk ends: the hero), `momentArc.ts` (the hero cards' sideways-scrolling
  row), `intoScreen.ts` (the scroll into a section's big screen, where the next section appears), `stageCurtain.ts` (the events stage's curtain, opened by the scroll) and `heroSparkle.ts` (each bulb's twinkle, worked out
  once; the motion itself is CSS keyframes in `styles/globals.css`).
- `src/hooks/` : custom React hooks (`useReducedMotion.ts`, `useWebGLSupport.ts`, `usePageVisible.ts`,
  `useScrollLock.ts`, `useImagesReady.ts`, `useGateSequence.ts` for the gate's steps, `useGardenSway.ts`,
  `usePalmSway.ts`, `useJourney.ts` for the shared journey state, `useKaribuNdani.ts` for the walk, the video and its
  fallbacks, `useLandingLoaded.ts` for fetching heavy media only after the landing,
  `useFullyLoadedMedia.ts` for downloading the clip in full before it plays, `useSunset.ts` for the sunset, `useDoorwaySeat.ts` for the place between the open doors, `useMomentArc.ts` for the hero cards' row,
  `useIntoScreen.ts` for the scroll from one section to the next, `useSpotlight.ts` for the event in the light, `useStageCurtain.ts` for the curtain, `useModal.ts` for a window over the page, `useSiteSound.ts` for the site's sound, `useWayToEvents.ts` for the glide to the events, `useGlidingMark.ts` for the glass bar's highlight, `useScrollRail.ts` for the scrollbar's place and dragging it,
  `useScreenVideo.ts` for a video on the big screen).
- `src/content/` : all words and data, separate from code (`copy.ts`, `events.ts`,
  `links.ts` for the ticket link, `brand.ts` for the logo file, `gateScene.ts` for the two gate pictures and everything
  measured from them, including the sway regions and the palms, `gateSequence.ts` for every gate timing,
  `karibuNdani.ts` for the experience after "Walk In": the clip, where its first frame lies on the landing, its camera, the part shown,
  the stills, what a narrow screen follows, the arch, the dive into the tunnel, and every timing; `hero.ts` for the
  hero's photo, its bulbs and screen measured in it, the twinkle's numbers and the moment cards' photos and tilts; `comeAlive.ts` for the crowd photo, its screen and bulbs, and
  `comeAliveMotion.ts` for the scroll into it and on to the events stage; `eventsStage.ts` for the stage's curtain; `karibuNdaniSteady.ts`
  for the clip's per-frame steadying correction, `clipPan.ts` for the clip camera's turn as the far horizon moves,
  `sunset.ts` for the sun's
  path and the light from golden hour to dusk, `skyOutlines.ts` for the open sky measured in the landing picture, the
  stills and the clip; `sound.ts` for the site's sound).
- `src/lib/` : small pure helpers (`device.ts`, `webgl.ts`, `glProgram.ts` for compiling a WebGL2 program,
  `gateGeometry.ts` and `doorLayout.ts` for the gate stage's CSS positions, `gateCamera.ts` for where the
  camera stops in front of the open gate, `percentBox.ts`, `gateParts.ts`, `journeyStore.ts` for the shared journey
  state, `walkInView.ts` for the walk's maths: where the clip's frame lies on the landing and on the screen, its
  camera at a moment, and the moves that keep the clip and the landing as one picture, `doorwaySeat.ts` for where a card stands between the open doors, `ticketShape.ts` for the outlines of the gate's ticket, `skyOutline.ts` for where open
  sky lies on screen from the measured outlines, `skyMask.ts` for the open sky as a soft mask, `skyCanvas.ts` for sizing and switching the sky's canvases,
  `sunDrawing.ts` for drawing the sun cut softly to the sky, `skyTintDrawing.ts` for drawing the sky's colours, `polygonClip.ts` for a measured shape placed over its picture (the door lifts), `clipMove.ts` for how the steadied frame lies now, shared with the sky, `sunPlace.ts` for where the sun is on screen (held in the
  clip's frame as its camera turns), `smoothTrack.ts` for a value on a smooth curve through keyed points, `screenZoom.ts` for the zoom into a big screen, `stagePlaces.ts` for where events lie on the stage, `curtainDrawing.ts` for drawing the curtain at any point of its opening, `sectionIds.ts` for the scrolled sections' ids, `soundStore.ts` for whether the site's sound is on, `soundPlayer.ts` for playing it).
- `src/types/` : shared TypeScript types (`gate.ts`, `karibuNdani.ts` for its phases, `comeAlive.ts` for the choices, `intoScreen.ts` for a move through a big screen, `eventsStage.ts` for the curtain, `sunset.ts` for the sky's layers, a refresh of the sky's painters and the measured pictures).
- `src/styles/` : `tokens.css` (colours, fonts, spacing), `globals.css`, `events-stage.css` (how the events stage's light and posters move) and `stage-curtain.css` (its curtain, floor, lamp and title).
- `public/` : assets, split into `models/`, `textures/`, `images/` (the landing's pictures in
  `images/landing/`, the hero's photo in `images/hero/`, the crowd's in `images/come-alive/`, the event posters in `images/events/` and the curtain's pieces in `images/events/stage/`, the logo in `images/brand/`), `experience/` (the Karibu ndani video and the two reduced-motion stills, served as delivered), `videos/` (the big screen's videos),
  `fonts/` (Bebas Neue and DM Sans, with their licences), `audio/`.
- `assets/tickets/` : the cinema ticket pictures the user gave for the gate's buttons, cut out. Never served; not used.
- `assets/audio/` : the site's earlier track (2026-12-22), kept in case it is wanted back. Never served; not used.
- `assets/tour/` : pictures the user delivered for an earlier Tour (with people in them). Never served; not used.
- `karibu-ndani/` : the delivered brief (`BUILD_PROMPT.md`) and its source files. Not served.
- `docs/` : project notes (see Read first); `docs/style-references/` holds the style pictures (reference only, never shipped).

### Where new work goes
- A new scene or moment in the story: new file in `components/chapters/`, new
  timeline in `animations/`, and a line added to `app/page.tsx`.
- A new 3D object: new file in `components/scene/`. Reuse an existing one if it fits.
- A new button, card or label: `components/ui/`.
- New wording or event data: `content/`. Never inside a component.
- New scroll or motion behaviour: `animations/`. Never inside a scene or ui file.
- A new page: new folder in `app/`. Do not squeeze it into the home page.
- Something used in two or more places: move it to `ui/`, `hooks/` or `lib/`.
- Unsure where something belongs: ask before creating files, and record the decision
  in docs/architecture.md.

## Code rules
- One component per file. Keep files under about 150 lines. Split when bigger.
- Every file starts with a one-line comment saying what it is for.
- Names say what a thing is: `TicketButton`, `gateTimeline`, `useScrollProgress`.
- TypeScript strict. No `any`. Props are typed.
- No magic numbers. Name them as constants at the top of the file or in tokens.
- Comments explain why, not what.

## Commands
- `npm run dev` : start locally
- `npm run build` : production build
- `npm run lint` : check code

## Keeping docs up to date
- After any change that affects structure, stack, design or decisions, update this
  file and the matching file in docs/ before finishing the task.
- Tick off finished items in docs/roadmap.md.
- Record placement decisions in the Decisions section of docs/architecture.md, with the date.
- If a new folder, file type or rule is introduced, add it to the folder map above.
- At the end of every task, say which docs were updated, or say none needed updating.
- Never leave code and docs disagreeing.

## Read first
Before a big task, read: docs/architecture.md, docs/design.md, docs/animations.md,
docs/features.md, docs/roadmap.md, docs/reference-cavyfest.md.
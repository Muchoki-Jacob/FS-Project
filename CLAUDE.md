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
  the painted doors, darker in the picture, are lifted on screen to match: `DoorLift`), and the picture moves with the wall (no parallax), so only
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
  (2026-12-26: one seamless movement from "Step In" to the hero, no hitch, no cut across the gate) "Step In" plays one finished
  video of the walk with everything already in its picture: the steady camera, the gate, the golden light, the sun, nightfall and
  the push into the tunnel. The browser only plays it: nothing is laid over it, corrected or redrawn while it plays, so never add
  live effects to the walk; change the video instead (`karibu-ndani/finishing/README.md` says how). It is made from the user's
  own clip (`karibu-ndani/video/karibu-ndani-arch.mp4`, kept as delivered), whose camera jumped sideways in one frame at the
  tents (5.97 s), lurched after it and dropped its pace at 9.8 s; its camera now follows one smooth path, at 60 frames a second,
  and the speckled grass, the blue strip under the arch and the stripes in the sky between the doors are cleaned. There is one for each
  screen shape (`content/walkVideos.ts`): wide, tablet (3:4) and phone, the narrow ones already following what matters; only the one
  needed is downloaded, in full, after the landing has loaded, and warmed up unseen. Its first frame is the open-gate landing
  itself: it is laid exactly over it, fades in over 0.3 s while still, then grows to cover the screen in one plain move
  (`walkHandOver.ts`), so no edge or cut ever shows.
  What the walk shows (unchanged): in through the doorway, past the tents, into the lantern-lit hedge arch and its tunnel, never pausing. A sun
  sits in the top-right sky on the landing (as the doors open it settles where the video has it: `lib/sunPlace.ts`) and sets to the
  lower left (south-west, never drifting back), always behind everything: the arch, trees, tents and hedge. The light changes stage by
  stage as a real sunset does: golden hour (0.5 to 3 s), the sun low with an amber and rose sky (3 to 6 s), then early dusk (6 to
  9.7 s), the pages' own navy coming down from the top with the sunset left low, as from 4 to 7 in the evening, the lanterns standing out
  warm. From 10.7 s the hero dissolves in over the moving tunnel (1.4 s); scrolling is set up only after that, so nothing stalls, through
  `onWalkInComplete` (`animations/walkInComplete.ts`). There is no screen of its own between them. Escape goes straight to the hero.
  Reduced motion, or a video that cannot play: `tents.jpg` then `arch-tunnel.jpg` fade in over the landing with the live
  sunset light (`SunsetSky`, `content/sunset.ts`, only in the open sky measured in `content/skyOutlines.ts`), then the hero. The header's logo
  has nothing behind it (on request, 2026-12-26: no "white cloud"): navy and orange on the bright landing, its letters turning cream, once
  and by itself, from 3.2 s of the walk, and so on every page after. The "Karibu ndani" button breathes a soft warm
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
  six plain name-only cards in the background's navy, the chosen one orange (on request, 2026-12-26: Cinema, Moments, Games, Vendors, Live
  Performance, Food; Dance was removed); each shows on the big screen as a slideshow of 7 of the user's photos, one gliding softly over the last. The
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
- The opening screen (on request, 2026-12-26, first shown as a mock-up; it replaced the gate picture's flat grey and green edges): while the
  gate's pictures load, only the logo (cream letters) on plain navy: it fades in, growing very slightly, as the orange sun rises inside its arch
  behind the people (`OpeningScreen`, `styles/opening-screen.css`, so it plays before any script). Simple and calm, after aafa.africa's (a sunset
  glow, petals and a light behind the logo were tried and removed, on request): add nothing to it. It stays at least 2.4 s and until the pictures are ready,
  30 s at most, then fades onto the gate; if the page's scripts never run it leaves by itself after 31 s. Never let the grey and green show.
- The logo is drawn shape for shape from the brand's own original PDF (2026-12-26): `film-sunset-logo.svg` (navy and orange, bright scenes) and
  `film-sunset-logo-night.svg` (cream letters, dark scenes; `film-sunset-logo-sunrise.svg` is the same with its sun rising, for the opening screen). Its dots are square film-strip holes. Never redraw it.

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
  `DoorLift` for the painted open doors lifted to the closed gate's brightness, in the grounds picture);
  moving it is the camera. `SunsetSky.tsx` is the sun on the landing and the evening light over the reduced-motion stills.
  `KaribuNdaniStage.tsx` is laid over the landing after "Walk In": the video and the
  reduced-motion stills, each an `ExperienceVideo` or `ExperiencePicture` in an `ExperienceLayer` (fades; the frame
  covers every screen). The hero's `HeroBackdrop.tsx` (its still photo, dimmed, the big screen bright and the bulbs
  twinkling above the dim); `CrowdBackdrop.tsx` (the crowd at the big screen), `ScreenSlides.tsx`, `ScreenVideo.tsx` and `ScreenNote.tsx` (what shows on it: photos, a video, or a note) and
  `Bulbs.tsx` (a photo's twinkling bulbs, shared). The events stage's `Spotlight.tsx`, `StageLamp.tsx`, `StageCurtain.tsx` (cloth, drapes, front edge) and `StagePoster.tsx`.
  No page text and no scroll logic.
  Moving objects get their motion as a prop built in `animations/` (see docs/architecture.md).
- `src/components/ui/` : flat 2D interface pieces (`Header.tsx`, `TicketButton.tsx`, `ReserveButton.tsx` for the header's way to the events,
  `ScrollCue.tsx`, `TextCard.tsx`, `GateButton.tsx` (the gate's simple ticket), `DoorwaySeat.tsx` (stands it between the open doors), `SceneHeadline.tsx`,
  `CoverFrame.tsx` and `ImageAnchor.tsx` for placing things on spots in a picture that covers
  the screen, `BackdropImage.tsx`, `BrandReveal.tsx`, `ActionButton.tsx` for a scene's main next step such as
  Continue, `MomentCard.tsx` for a moment of the evening as a photo card that tilts when touched, `TitleWords.tsx` for the words of every title, `StoryParagraph.tsx` for a short story with
  orange key phrases, `InviteCard.tsx` for a question answered by an action, `GlideBar.tsx` for choices in one glass bar with a gliding highlight,
  `ChoiceCard.tsx` for a plain name-only choice, `KeepScrolling.tsx` for the scroll cue as a button, `ScrollRail.tsx` for the page's own scrollbar, `EventMark.tsx` and `EventDetails.tsx` for an event on the stage, `OpeningScreen.tsx` for the logo while the gate loads, `TicketWindow.tsx` for the seller's ticket page within the site, `SoundButton.tsx` for the sound switch). Reusable and content-free.
- `src/animations/` : all scroll and motion logic. One file per chapter timeline
  (`gateTimeline.ts`, with `gateCamera.ts` for the landing camera's move to its stop in front of the open gate) plus shared
  helpers (`scrollEngine.ts`, `easing.ts`). Ambient motion lives here too (`gardenSway.ts`, the garden's
  swaying foliage; `palmSway.ts` and its GPU program `palmSwayShader.ts`, the palms above the gate's wall).
  After "Step In": `walkHandOver.ts` (lays the finished walk video over the landing and grows it to the screen in one plain move),
  `karibuNdaniPlayer.ts` (warms the video up and plays it once it can play through), `videoFrames.ts` (a callback for each new
  frame, or once at a given moment), `sunsetLight.ts` (the sun's place, the light and the evening grade at each point of the
  sunset, for the landing and the stills), `skyPainter.ts` (each refresh, reads the open sky once and hands it to `skyTintPainter.ts`,
  the sky's own colours, and `sunPainter.ts`, the sun; stopped while the video plays), `skyReader.ts` (where open sky is on
  screen now), `stillsSequence.ts`
  (the stills on a timer), `walkInComplete.ts`
  (`onWalkInComplete`, called as the walk ends: the hero), `momentArc.ts` (the hero cards' sideways-scrolling
  row), `intoScreen.ts` (the scroll into a section's big screen, where the next section appears), `stageCurtain.ts` (the events stage's curtain, opened by the scroll) and `heroSparkle.ts` (each bulb's twinkle, worked out
  once; the motion itself is CSS keyframes in `styles/globals.css`).
- `src/hooks/` : custom React hooks (`useReducedMotion.ts`, `useWebGLSupport.ts`, `usePageVisible.ts`,
  `useScrollLock.ts`, `useImagesReady.ts`, `useGateSequence.ts` for the gate's steps, `useGardenSway.ts`,
  `usePalmSway.ts`, `useJourney.ts` for the shared journey state, `useKaribuNdani.ts` for the walk, the video and its
  fallbacks, `useLandingLoaded.ts` for fetching heavy media only after the landing,
  `useFullyLoadedMedia.ts` for downloading the walk video in full before it plays, `useWalkVideo.ts` for the one that suits the screen, `useSunset.ts` for the sunset, `useDoorwaySeat.ts` for the place between the open doors, `useMomentArc.ts` for the hero cards' row,
  `useIntoScreen.ts` for the scroll from one section to the next, `useSpotlight.ts` for the event in the light, `useStageCurtain.ts` for the curtain, `useModal.ts` for a window over the page, `useSiteSound.ts` for the site's sound, `useWayToEvents.ts` for the glide to the events, `useGlidingMark.ts` for the glass bar's highlight, `useScrollRail.ts` for the scrollbar's place and dragging it,
  `useScreenVideo.ts` for a video on the big screen, `useSlides.ts` for moving through a choice's photos).
- `src/content/` : all words and data, separate from code (`copy.ts`, `events.ts`,
  `links.ts` for the ticket link, `brand.ts` for the logo files, `gateScene.ts` for the two gate pictures and everything
  measured from them, including the sway regions and the palms, `gateSequence.ts` for every gate timing,
  `walkVideos.ts` for the finished walk videos, one for each screen shape, and where each lies on the landing; `karibuNdani.ts` for
  the stills and the timings after "Step In"; `hero.ts` for the
  hero's photo, its bulbs and screen measured in it, the twinkle's numbers and the moment cards' photos and tilts; `comeAlive.ts` for the crowd photo, its screen and bulbs, and
  `comeAliveMotion.ts` for the scroll into it and on to the events stage; `eventsStage.ts` for the stage's curtain; `sunset.ts` for the sun's
  path and the light from golden hour to dusk, `skyOutlines.ts` for the open sky measured in the landing picture, the
  stills; `sound.ts` for the site's sound).
- `src/lib/` : small pure helpers (`device.ts`, `webgl.ts`, `glProgram.ts` for compiling a WebGL2 program,
  `gateGeometry.ts` and `doorLayout.ts` for the gate stage's CSS positions, `gateCamera.ts` for where the
  camera stops in front of the open gate, `percentBox.ts`, `gateParts.ts`, `journeyStore.ts` for the shared journey
  state, `walkFit.ts` for which walk video suits a screen and how it lies on the landing, `doorwaySeat.ts` for where a card stands between the open doors, `ticketShape.ts` for the outlines of the gate's ticket, `skyOutline.ts` for where open
  sky lies on screen from the measured outlines, `skyMask.ts` for the open sky as a soft mask, `skyCanvas.ts` for sizing and switching the sky's canvases,
  `sunDrawing.ts` for drawing the sun cut softly to the sky, `skyTintDrawing.ts` for drawing the sky's colours, `polygonClip.ts` for a measured shape placed over its picture (the door lifts), `sunPlace.ts` for where the landing's sun is on screen, `screenZoom.ts` for the zoom into a big screen, `stagePlaces.ts` for where events lie on the stage, `curtainDrawing.ts` for drawing the curtain at any point of its opening, `sectionIds.ts` for the scrolled sections' ids, `soundStore.ts` for whether the site's sound is on, `soundPlayer.ts` for playing it).
- `src/types/` : shared TypeScript types (`gate.ts`, `karibuNdani.ts` for its phases, `comeAlive.ts` for the choices, `intoScreen.ts` for a move through a big screen, `eventsStage.ts` for the curtain, `sunset.ts` for the sky's layers, a refresh of the sky's painters and the measured pictures).
- `src/styles/` : `tokens.css` (colours, fonts, spacing), `globals.css`, `events-stage.css` (how the events stage's light and posters move) `stage-curtain.css` (its curtain, floor, lamp and title) and `opening-screen.css` (the opening screen's movement).
- `public/` : assets, split into `models/`, `textures/`, `images/` (the landing's pictures in
  `images/landing/`, the hero's photo in `images/hero/`, the crowd's in `images/come-alive/` and the slideshows' in its `nights/`, the event posters in `images/events/` and the curtain's pieces in `images/events/stage/`, the logo in `images/brand/`), `experience/` (the finished walk videos and the two reduced-motion stills), `videos/` (the big screen's videos),
  `fonts/` (Bebas Neue and DM Sans, with their licences), `audio/`.
- `assets/logo/` : the soft logo picture used before the original was given. Never served; not used.
- `assets/tickets/` : the cinema ticket pictures the user gave for the gate's buttons, cut out. Never served; not used.
- `assets/audio/` : the site's earlier track (2026-12-22), kept in case it is wanted back. Never served; not used.
- `assets/tour/` : pictures the user delivered for an earlier Tour (with people in them). Never served; not used.
- `karibu-ndani/` : the delivered brief (`BUILD_PROMPT.md`) and its source files, the user's original walk clip among them (`video/`), and
  `finishing/`, the tools that make the finished walk videos from it. Not served.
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
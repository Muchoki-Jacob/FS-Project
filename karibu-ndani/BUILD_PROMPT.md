# Build the new "Karibu ndani" experience

## What I want
The visitor clicks **Karibu ndani**, the gates open, and the scene glides straight into the event in one
continuous shot: through the gate, across the field past the tents and lamps, into the arch tunnel.
The glide is our final video, `video/karibu-ndani.mp4`. Use it. Do not rebuild it from pictures.

## Do not touch
The landing page before the click: closed gate, moving palms/trees, headline, plaque, logo, their layout and timing.
Keep the existing door-opening animation on "Karibu ndani".

## This overrides earlier notes
CLAUDE.md says the walk-in uses the gate's own pictures with no crossfade, ends at the tents, and does not use the
tunnel. START-HERE.md describes that same earlier walk-in. Both are replaced by this file for everything after the
doors open. All other rules in CLAUDE.md and AGENTS.md still apply.

## Step 1: undo the earlier attempt
The earlier attempt is the "Walk In" button and the walk-in after it. Likely files (check every import first):
- `components/chapters/WalkInChapter.tsx`, `components/scene/WalkInStage.tsx`, `hooks/useWalkIn.ts`
- `animations/walkInDraw.ts`, `walkInFrame.ts`, `walkInPlayer.ts`, `walkInComplete.ts`
- `lib/walkInView.ts`, `lib/monotoneCurve.ts`, `content/walkIn.ts`
- walk-in parts of `useGateSequence.ts`, `GateChapter.tsx`, `journeyStore.ts`, `page.tsx`, `JourneyScrollCue.tsx`,
  `content/copy.ts`, `styles/tokens.css`
- `public/tour/`
Before changing anything: back up (commit on a new branch), list what you will delete or edit, and wait for my OK.
Do not revert the landing page or the door opening, even if git history mixes them with the walk-in.

## Step 2: add the assets
Put `video/karibu-ndani.mp4` (1920x1080, about 15 s, silent), `images/first-frame.jpg` and `images/last-frame.jpg`
in `public/experience/`. The other stills are for the reduced-motion version.

## Step 3: the sequence
1. Preload the video after the landing has loaded, without slowing the landing.
2. Click "Karibu ndani": the doors swing open as they do now.
3. As soon as they are open, with no "Walk In" button and no pause, crossfade (about 600 ms) into the video and play
   it once: `muted`, `playsinline`, no controls, no loop. Start it only when it can play through.
4. Hold the last frame (arch tunnel). Fade up the existing "Karibu ndani" card with "Continue".
   Continue calls `onWalkInComplete`, which stays empty for now.

## Requirements
- No black flash or visible jump. The open gate on the site and the video's first frame are framed differently
  (the site's garden also has a signpost, the video does not), so tune the handover and show me how it looks.
- Landscape: `object-fit: cover`. Tall phones: `contain` over a blurred copy of the frame.
- A "Skip" button that jumps to the last frame.
- Reduced motion, or video fails: fade through `gate-open.jpg`, `tents.jpg`, `arch-tunnel.jpg`, then the card.
- Follow the folder map (wording in `content/`, motion in `animations/`), and update CLAUDE.md and `docs/`.

## When done
Run lint and build, test on desktop and phone widths, and tell me what you removed, what you added and what
you could not do.

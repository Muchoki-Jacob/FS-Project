# Design

## Mood
A calm, chilled garden picnic at golden hour. Warm sunset gold lights everything,
the garden is full of flower colour, and the ground is soft green. Relaxed,
welcoming, communal, a little nostalgic. Think string lights, a glowing screen,
blankets on the grass and open sky.

## Colour: four (on request, 2026-12-22)
The site itself (backgrounds, words, buttons) uses only these, so it reads as one place:
1. Navy, from the logo: every dark background, the cards, the glass, and dark words on light. `--color-night`,
   `--color-night-deep`, `--color-ink`, `--color-stage-*`, `--color-card-navy`. No brown or plum.
2. Sunset orange, for action: `--color-accent`. Every main button, the chosen card and place, key words, the scrollbar.
3. Cream, for reading: `--color-cream`.
4. A touch of pink: `--color-blossom-pink`. The "Picture it" lead-in, and a button under the pointer.

The scenes keep their own light and nature: the sunset's golds, roses and lavenders (`--color-sky-*`, `--color-sun-*`,
`--color-sunset-*`), garden green, and the gate's wood on its two tickets (`--color-gate-button`, `-ray`, `-end`, `-ink`).

## Colour rules
- All colours live in `src/styles/tokens.css`. Never hardcode a colour inside a component.
- Orange means "press here" or "this one"; use it for nothing else but a few key words.
- The sky moves through the story: golden hour at the gate (about 6 p.m., the sun low
  and setting), then orange, then dusk, like the reference image's evening.
- Text sits on cream or on a soft dark panel, never straight on busy flowers.

## Typography (on request, 2026-12-22)
Two fonts, both free to use (SIL Open Font License, kept beside them in `public/fonts/`), about 50 KB together:
- Bebas Neue (`--font-display`), tall narrow capitals: titles, names, cards, tickets and buttons. It has one weight, so it
  is never set bold or italic.
- DM Sans (`--font-body`, `--font-label`): everything that is read, and small labels.

## Buttons (on request, 2026-12-22)
- Every main action is one button: orange, navy capitals, lightly rounded, turning pink with a soft glow under the pointer
  (`buttonStyles.ts`). "Reserve your evening", "Get your ticket" and "Talk to us" differ only in size. The blue ticket
  colour is gone.
- "Reserve your evening" and the drum beside it are small and equally tall: 36 px on a phone, 40 px above; an unseen edge
  keeps them 44 px to tap.

## UI objects
- One signature interactive object reused for main actions, so the interface feels like
  part of the world. At the gate this is a simple cinema ticket to pick up, small and
  straight: scalloped ends with a round bite, sun rays, a few stars, a coloured end, no words but its own (on
  request, 2026-12-22, after a picture the user gave): "Karibu ndani" just below the door handles, then "Step In" between the open doors, touching neither.
- Titles: all five share one look (`TitleWords`, on request, 2026-12-22): cream, the last words in the sunset's colours
  (`--sunset-text`), a thin navy edge (`--title-lift`) so they read on the bright sky too.
- Scene headline: a title like the others, written into
  the sky above the doors.
- Text card: a soft translucent panel that keeps copy readable over moving scenes.
- Header: the Film Sunset logo top left, from the brand's own original (2026-12-26): `film-sunset-logo.svg`, navy and orange, on the bright
  landing; `film-sunset-logo-night.svg`, its letters and lines in cream, from dusk on (`--logo-dusk`). Nothing behind it (the light pool, seen as
  a white cloud, was removed on request).
- The opening screen (2026-12-26, on request): the night logo alone on plain navy, its sun rising inside the arch; simple, after aafa.africa's
  (navy with a sunset glow and petals was tried first and found too vibrant).
- Scroll cue: a quiet animated hint that appears when scrolling is needed.

## Layout
- Centred and calm. One message on screen at a time.
- The 3D scene provides the empty space, so text can float in one clear area.

## Style references (on request, 2026-12-13)
Every scene, 3D walk, animation and video follows these pictures in `docs/style-references/`. They are for
looking at only: never shipped, copied or traced (some show characters and art that belong to others).
- Sunset sky: `sunset-sky-rooftop.png`. Peach to rose to soft lilac, small warm clouds, a low glowing sun.
- Lake and valley mood: `swans-lake-valley.png`. Calm dark water with gold reflections, soft hills, willows,
  blossom and backlit haze.
- Flowers and garden details: `duck-pink-bag-street.png`, `goose-headscarf-flowers.png`. Cozy and stylish,
  with daisies, pink blooms in pots, climbing roses, cobbles, little signs and awnings.
- Stone and moss: the mossy stone wall of the landing's gate (`public/images/landing/`). Weathered stone,
  moss and climbing flowers.
- Light: `duckling-daisy-outfit.png`, `chickens-pool.png`. Soft pastels and warm, gentle light.
- Feel: storybook animation that looks almost real, with soft natural light, real-looking surfaces and
  gentle detail. Never cartoon or toy-like shapes: no blobby trees, block tents, or plain boxes and
  balls standing in for real things.

## Imagery
- A 3D garden world with a storybook look that is almost real (see Style references): trees, flowers and soft green grounds.
- The landing is two final pictures of one scene, used as delivered (never redrawn, recoloured or
  regenerated): `public/images/landing/gate-closed.png`, a round wooden gate with
  a sunburst pattern and brass rings, closed, in an old stone garden wall with flowers, palms and
  trees at golden hour, light glowing through the seam (softened on screen to a warm gold, on
  request); and `public/images/landing/grounds-open.webp` (since 2026-12-17, replacing garden-open.png),
  the same gate from closer in, its doors open onto the event grounds: a long lawn, glowing tents and a
  small arch on the horizon under a pink-gold sky. The pictures carry no live text; the headline
  ("The magic is already inside.") and buttons are drawn live. The gate stays centred on every
  screen; narrow phones crop the wall at the sides.
- At rest the doors stand slightly ajar (20 degrees), so a thin gap shows the garden's light and a glimpse
  of what is inside.
- Its life: the palms above the wall sway softly left and right in the wind from the first moment; the camera
  glides toward the gate as the doors swing open and stops a few steps back, the open gate framed
  by its wall and ring with the doors swung in on either side (`GATE_END_SCALE`), the grounds seen
  through them. It stops with the whole stone arch below the brand text. The wall, the ring and the
  front grass never move.
- Breathing space: the picture is placed from its top edge, so there is sky above the headline
  (about 15% of the screen's height on desktop, 11 to 13% on tablets and phones) and clear sky
  between the headline and the top of the ring.
- Inside, the brand appears as live text: "FILM SUNSET" in large cream capitals with the line
  "Unforgettable outdoor movie experience" beneath in DM Sans, lifted off the photo by
  `--text-shadow-lift`: a close warm-brown edge and a wider warm shadow under the letters (2026-12-18: the dark pool
  behind the text read as a grey smoky band and was removed). The "Step In" button matches "Karibu ndani" and sits
  low, under the doorway (on the stepping stones on a phone), so the view through it stays clear. The "Karibu ndani"
  button breathes a soft warm glow (`--gate-button-glow-low`, `--gate-button-glow-high`, 2.8 s; a still glow with reduced
  motion) and lifts slightly on hover, pressing in on tap.
- After the doors open (2026-12-17) there is one gate only, the landing's own; the brand title is a little
  smaller (at most 5.5 rem) so the arch fits below it with clear sky. After "Step In" the walk video (made from
  the user's clip, 2026-12-26: `content/walkVideos.ts`) carries on from the landing's own picture: through
  the doorway, past the glowing tents, into the lantern-lit hedge arch. Every screen is covered, a phone too
  (2026-12-18: no blurred bands); a phone's view pans with what matters. It no longer holds at the arch (2026-12-19):
  it goes on into the tunnel, and while the camera is still moving into its glow the hero dissolves in over it:
  nothing in between (a golden screen was tried and removed).
- The sunset night glow (2026-12-19, on request): the look of the hero and every page after it. Night darkness from the
  top (`--night-glow-sky`, to `--color-night-deep` at the very bottom) and a warm glow low along the horizon, sunset
  orange into rose (`--night-glow-horizon`, screen-blended so it lights rather than paints). The lights in a page's
  photo stay glowing and noticeable above it.
- The hero (2026-12-19): a night session photo, still, dimmed (`--hero-dim`, ink at 40%) under the night glow. Above
  the dim: the big screen brighter (`--hero-screen-lift`) and the festoon bulbs twinkling (`--hero-bulb-glow`). No
  "What is" title: a headline in Bebas Neue, cream, and one short paragraph in
  cream body text, top left on a wide screen. The headline's promise ("whole evening.") is set in the
  sunset's colours (`--sunset-text`, gold to orange to rose); over the story a small uppercase "Picture it" lead-in in
  pink after a short sunset rule. Then "Talk to us", the orange button with a soft glow and an arrow
  that leans forward on hover (`ACTION_GLOW_CLASS`, `--action-glow`).
  2026-12-21, on request: on a wide screen the headline runs on one line along the open sky
  (`--hero-headline-size`; a much larger one was tried and was too big). The story is one paragraph in DM Sans
  with three key phrases in orange (`StoryParagraph`, `--hero-story-size`; a bulleted list was tried and refused).
  "Talk to us" sits in a dusky glass card with a fine orange edge (`InviteCard`, `--invite-glass`), after its question;
  the card is a small strip at the left on every screen, only the question and the pill (44 px tall on a phone).
  Four moment cards: plain cream snapshots (`--moment-shadow`), photos 4:3, a title in Bebas Neue and one line in
  navy, upright, equally tall and evenly spaced; only the one touched tilts (on request, 2026-12-21). They sit on one sideways-scrolling row: on a wide screen always opening at "Bring your people" then
  "Get comfortable", on every return too (on request, 2026-12-22), and straight on a wide screen (on request,
  2026-12-21), on a curved track on a phone or tablet, where each card
  sinks and turns by its distance from the middle (`heroArc`), so the row bends like a wheel's rim. On a wide screen the
  row is at the right with faded ends; on a phone it runs under the words, the next card peeking in.
- The page's scrollbar (2026-12-21): a slim orange handle on a faint track at the right edge, over the scene, from the hero
  on (`--scroll-track`, `--scroll-handle`).
- "Watch it come alive" (2026-12-21): the crowd close to the big screen, straight on, under the night glow. A title and
  nothing else in words (an instruction line, icons, ticket-shaped cards and "Now playing" were tried and removed). Two
  rows, each its own style: nine places in one glass bar, an orange highlight gliding to the chosen one (`GlideBar`;
  pills hanging under a line of lights were tried and removed, on request: not appealing, not user friendly); six plain name-only cards in the background's navy (`--choice-card`), the chosen one orange
  (`--choice-card-chosen`). On a phone the places slide sideways and the cards are small, three to a row (two larger ones to a row were too big, on request), which leaves room for a larger big screen.
- The sunset (2026-12-17): a soft sun in the top-right sky, setting to the lower left, behind the second tent, as the visitor walks in (2026-12-22).
  Stepping through the gate onto the field, the scene fills with golden-hour light (2026-12-18, `--sunset-golden`:
  gold from the sun's side, fading out away from it). Then, like a real sunset and not evenly over the scene
  (2026-12-18): with the sun near the horizon the sky turns deep amber by it, rose above and a first lavender at the
  top, while the low sun's orange-rose comes from the right; after it sets the top of the sky deepens to blue-violet
  over an orange-pink band low where it went down, and the scene darkens to early evening, its shadows a little
  cooler, while the lanterns, fireflies and the tunnel's glow stay bright and stand out more. Reaching the arch it
  stays warm: a low amber-rose afterglow from the right, tent canvas a warm cream, no white rim or haze (`--color-sun-*`,
  `--color-sky-tint-*`, `--sunset-golden`, `--sunset-warm`; the grade's strengths in `content/sunset.ts`). The sun sets
  always down and to the left, never back, behind the second tent, always behind every object, and it stays
  put in the scene as the camera turns. It starts in the sky's top-right corner, clear of all text.
- As dusk comes in (from 3.2 s of the walk) the logo's letters turn from navy to cream, with nothing behind it.
- The gate's doors are one door from closed to open: the same warm wood brightness throughout (the open doors painted
  in the pictures are lifted on screen with `--color-door-lift`). At the end of the walk the top of the screen deepens
  into a warm dusk (`--color-dusk-shade`, `--sunset-top-shade`). (2026-12-18: a frosted plate with an outline was tried and removed on request; a softer pool
  was tried too and lost the pale "ET" against the bright hedge, so the pool is as it was.)
- There is no Skip button (removed on request, 2026-12-22).
- Real photos or footage of Film Sunset nights appear inside the world, for example
  on the cinema screen.
- A light film-grain overlay and soft vignette tie 3D and UI together.

## Accessibility
- Text contrast must stay readable over every scene, even with all the colour.
- Zoom enabled. Reduced-motion version. Keyboard reachable buttons.

## The events stage (2026-12-22, on request)
- A theatre stage behind a red curtain (on request, 2026-12-26), cut out of the user's own picture; red is only here, as the
  curtain. Behind it only the colours of the pages before: almost black at the top, navy down to the wooden floor.
- One lamp, dark steel with a gold rim as in that picture (its six lights were too many, on request).
- One spotlight. Events lie flat on the floor as round pictures (like a coaster on a table), name, date and status under
  each. No event is lit until the visitor presses one; until then a soft orange light breathes around each (no instruction line).
- Only one event speaks at a time: the lit one shows its full poster, date, place, prices and "Get your ticket" or "Sold out". The others wait at the side, a little dim and soft, with only their name.
- Clear room between the heading and the lit poster on every screen (on request, 2026-12-22): about a sixth of a wide
  window's height, a little less on a phone.
- "Get your ticket" there is a small button, only as wide as its words (on request, 2026-12-22: the full width was too large),
  44 px tall so it stays easy to tap; "Sold out" is the same size.
- The sound switch is a djembe drum (on request, 2026-12-22): an African instrument, chosen by the user on a mock-up.
- "Reserve your evening" stands left of the drum at the top right (on request, 2026-12-22; under "Walk In"
  it was tried and moved).

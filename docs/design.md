# Design

## Mood
A calm, chilled garden picnic at golden hour. Warm sunset gold lights everything,
the garden is full of flower colour, and the ground is soft green. Relaxed,
welcoming, communal, a little nostalgic. Think string lights, a glowing screen,
blankets on the grass and open sky.

## Colour: three families
1. Sunset gold (dominant): the main colour of the brand. Light, sky, glow, headings
   and the overall warmth of every scene.
2. Garden bloom (accents): the colourfulness of flowers. Used for details such as
   roses, petals, bunting, posters and highlights. Colourful, but never louder than
   the gold.
3. Garden green (grounds): grass, leaves and hedges. Used for the ground and the
   natural surroundings. Soft and calm, not neon.

## Colour tokens
All colours live in `src/styles/tokens.css`. Real brand colours will replace the
placeholder values later without touching any component.
- Sunset gold: `--color-sky-gold`, `--color-sunset-gold`, `--color-sunset-orange`
- Garden bloom: `--color-rose`, `--color-blossom-pink`, `--color-poppy`,
  `--color-lavender`
- Garden green: `--color-leaf`, `--color-grass`
- Neutrals and dusk: `--color-cream`, `--color-ink`, `--color-dusk`, `--color-night`
- Materials: `--color-wood` (warm timber for placeholder objects)
- Gate text: `--color-cocoa` (the dark warm brown headline) with the `--text-shadow-glow`
  cream halo; the "Karibu ndani" and "Walk In" plaques use `--color-plaque-light`,
  `--color-plaque`, `--color-plaque-deep` and `--color-plaque-rim`, with cut corners set by
  `--plaque-corner`
- Tickets only: `--color-ticket`, a bold colour no other element may use
- Never hardcode a colour inside a component.

## Colour rules
- Gold is the dominant colour. Flower colours are accents. Green belongs to the ground.
- The sky moves through the story: golden hour at the gate (about 6 p.m., the sun low
  and setting), then orange, then dusk, like the reference image's evening.
- The Tickets button uses one bold colour that no other element uses, so it always
  stands out from the colourful scene.
- Text sits on cream or on a soft dark panel, never straight on busy flowers.

## Typography
- A small set of fonts, defined as tokens, loaded only if actually used.
- One expressive display font for headlines, one calm readable font for body text,
  one small-caps or label style for buttons.
- Fonts will be confirmed later. Use clean placeholders until then.

## UI objects
- One signature interactive object reused for main actions, so the interface feels like
  part of the world. At the gate this is a brass plaque ("Karibu ndani"): gold gradient, thin
  darker rim, cut corners and small-caps serif lettering, centred over the lower doors.
- Scene headline: warm italic serif in dark brown with a soft cream glow, written into
  the sky above the doors.
- Text card: a soft translucent panel that keeps copy readable over moving scenes.
- Header: the Film Sunset logo (`public/images/brand/film-sunset-logo-clear.png`, a sun over a crowd above a
  film strip, with a transparent background) top left, on its own with no card. The permanent Tickets
  button is hidden for now.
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
  request); and `public/images/landing/garden-open.png`,
  the same gate from closer in, open onto a sunny lawn (no doors painted in its opening; the sharper
  3072 x 2048 version since 2026-12-13), tents, bunting and a
  signpost (Cinema, Food, Games, Vendors, Art). The pictures carry no live text; the headline
  ("The magic is already inside.") and buttons are drawn live. The gate stays centred on every
  screen; narrow phones crop the wall at the sides.
- At rest the doors stand slightly ajar (20 degrees), so a thin gap shows the garden's light and a glimpse
  of what is inside.
- Its life: the palms above the wall sway softly left and right in the wind from the first moment; the camera
  glides toward the gate as the doors swing open and stops a few steps back, the open gate framed
  by its wall and ring with the doors swung in on either side (`GATE_END_SCALE`); then a gentle sway
  in the distant trees and bunting. "Walk In" carries the camera on through the doorway. The wall, the ring, the signpost and the
  front grass never move.
- Breathing space: the picture is placed from its top edge, so there is sky above the headline
  (about 15% of the screen's height on desktop, 11 to 13% on tablets and phones) and clear sky
  between the headline and the top of the ring.
- Inside, the brand appears as live text: "FILM SUNSET" in large cream capitals with the line
  "Unforgettable outdoor movie experience" beneath, in the display serif, lifted off the photo by
  `--text-shadow-lift` (a dark lift plus a warm glow) and a soft dark pool behind the text.
  The "Walk In" plaque below it matches "Karibu ndani".
- The walk-in (2026-12-16) stays in the landing's own picture (garden-open) and ends in `02-tents-dusk.jpg`, the
  same tents seen close up, laid onto garden-open's blurred tents so they simply come sharp. Pictures are served as
  delivered. Dusk is laid on screen only: a see-through tint (`--color-walk-in-dusk-from/-to`), a darkening
  (`--color-walk-in-dim`) and a vignette (`--color-walk-in-vignette`). The sun setting itself is to come.
- Real photos or footage of Film Sunset nights appear inside the world, for example
  on the cinema screen.
- A light film-grain overlay and soft vignette tie 3D and UI together.

## Accessibility
- Text contrast must stay readable over every scene, even with all the colour.
- Zoom enabled. Reduced-motion version. Keyboard reachable buttons.

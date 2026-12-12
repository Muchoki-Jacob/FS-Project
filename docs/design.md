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
  cream halo; the "Come In" plaque uses `--color-plaque-light`, `--color-plaque`,
  `--color-plaque-deep` and `--color-plaque-rim`, with cut corners set by `--plaque-corner`
- Debug only: `--color-debug-moving` and `--color-debug-still` (the wind mask view)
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
  part of the world. At the gate this is a brass plaque ("Come In"): gold gradient, thin
  darker rim, cut corners and small-caps serif lettering, centred over the lower doors.
- Scene headline: warm italic serif in dark brown with a soft cream glow, written into
  the sky above the doors.
- Text card: a soft translucent panel that keeps copy readable over moving scenes.
- Header: small logo and a permanent Tickets button.
- Scroll cue: a quiet animated hint that appears when scrolling is needed.

## Layout
- Centred and calm. One message on screen at a time.
- The 3D scene provides the empty space, so text can float in one clear area.

## Imagery
- Stylised 3D garden world with a warm painted look: trees, flowers and soft green grounds.
- The gate is one photograph, `public/images/gate-scene.png`, shown full-screen exactly as it
  looks: two wooden doors with film reel emblems, slightly ajar with golden light between
  them, palms on both sides, string lights, a flowering fence, tall golden grass and a stone
  path at sunset. The picture carries no text; the headline and button are drawn live.
  Nothing there is modelled geometry. The doors stay centred and fully visible on every
  screen; tall phones crop to the centre.
- Its only life is a gentle wind in the palms, grass and flowers. Behind the doors stands the
  picnic ground, `public/images/interior-scene.png` (blankets and cushions on a lawn facing the
  big screen at sunset). It is revealed in place as the doors open, and the visitor travels into it.
- Inside, the brand appears as live text: "FILM SUNSET" in large cream capitals with the line
  "Unforgettable outdoor movie experience" beneath, in the display serif, lifted off the photo by
  `--text-shadow-lift` (a dark lift plus a warm glow) and a soft dark pool behind the text.
  The "Walk In" plaque below it matches "Come In".
- Later chapters may use placeholder 3D objects until their own art arrives.
- Real photos or footage of Film Sunset nights appear inside the world, for example
  on the cinema screen.
- A light film-grain overlay and soft vignette tie 3D and UI together.

## Accessibility
- Text contrast must stay readable over every scene, even with all the colour.
- Zoom enabled. Reduced-motion version. Keyboard reachable buttons.

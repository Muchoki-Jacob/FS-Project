# Design

## Mood
Sunset and golden hour at an outdoor cinema. Warm, relaxed, communal, a little
nostalgic. Think string lights, a glowing screen, open sky and soft evening air.

## Colour
- Warm sunset orange is the lead colour.
- The sky moves through the story: pale gold, amber, orange, deep dusk.
- Final brand colours will replace the placeholders. Change them only in
  `src/styles/tokens.css`.
- Placeholder token names: `--color-sky-gold`, `--color-sunset-orange`,
  `--color-dusk`, `--color-night`, `--color-cream`, `--color-ink`.
- Never hardcode a colour inside a component.

## Typography
- A small set of fonts, defined as tokens, loaded only if actually used.
- One expressive display font for headlines, one calm readable font for body text,
  one small-caps or label style for buttons.
- Fonts will be confirmed later. Use clean placeholders until then.

## UI objects
- One signature interactive object (for example a ticket-stub style button) reused for
  every main action, so the interface feels like part of the world.
- Text card: a soft translucent panel that keeps copy readable over moving scenes.
- Header: small logo and a permanent Tickets button.
- Scroll cue: a quiet animated hint that appears when scrolling is needed.

## Layout
- Centred and calm. One message on screen at a time.
- The 3D scene provides the empty space, so text can float in one clear area.

## Imagery
- Mostly stylised 3D with a warm painted look.
- Real photos or footage of Film Sunset nights appear inside the world, for example
  on the cinema screen.
- A light film-grain overlay and soft vignette tie 3D and UI together.

## Accessibility
- Text contrast must stay readable over every scene.
- Zoom enabled. Reduced-motion version. Keyboard reachable buttons.

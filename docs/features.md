# Features

This is a first skeleton of the journey. Details will be filled in as the project grows.

## Main goal
Let the visitor feel they have stepped into a Film Sunset night, then make it easy to
get the ticket link.

## The journey (working draft)
Each step is one chapter, one file in `src/components/chapters/`.

1. Gate: a calm opening scene with one clear action to begin.
2. Arrival: the camera moves into the outdoor cinema space as the sky turns golden.
3. The screen: the big screen lights up and shows the Film Sunset feeling.
4. The night: a short moment about what a Film Sunset evening is like.
5. Choose your night: the visitor sees the upcoming night and its ticket link.
6. Finale: a warm closing scene with the ticket link and social links.

## Always present
- Tickets button, visible in every chapter.
- Scroll cue when scrolling is needed.
- Sound on and off toggle, with sound off by default.
- Skip option for long transitions.

## Ticket action
- The ticket link lives in `src/content/links.ts` so it can change without touching
  any component.
- Event details live in `src/content/events.ts`.

## Possible later pages
- Events, About, Gallery, Contact. Added only if needed, each in its own folder in
  `src/app/`, using the same colours, type and UI objects as the home experience.

## Not decided yet
- Final story, chapter names and scene designs.
- Which photos and footage appear inside the world.

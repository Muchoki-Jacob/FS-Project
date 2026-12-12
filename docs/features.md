# Features

This is a first skeleton of the journey. Details will be filled in as the project grows.

## Main goal
Let the visitor feel they have stepped into a Film Sunset night, then make it easy to
get the ticket link.

## The journey (working draft)
Each step is one chapter, one file in `src/components/chapters/`.

1. Gate: a photograph of two wooden garden doors at golden hour, slightly ajar, with
   warm light between them and a gentle wind in the palms and grass. One line ("The
   popcorn is already popping.") and one gold plaque button ("Come In") open the doors
   and carry the visitor through them into the picnic ground, where "FILM SUNSET" and
   "Unforgettable outdoor movie experience" appear with a "Walk In" plaque. Walking in
   moves on toward the big screen and hands over to the Arrival chapter. Scrolling is
   locked until then. Wording keeps a cinema and popcorn tone.
2. Arrival: scrolling walks the camera across the lawn toward the screen, as the sun
   sets and the sky deepens to dusk.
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

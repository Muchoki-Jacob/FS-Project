# Features

This is a first skeleton of the journey. Details will be filled in as the project grows.

## Main goal
Let the visitor feel they have stepped into a Film Sunset night, then make it easy to
get the ticket link.

## The journey (working draft)
Each step is one chapter, one file in `src/components/chapters/`.

1. Gate (the landing): a round wooden gate, its doors slightly ajar on a glimpse of the garden, in an old stone garden wall at golden hour,
   with light glowing through its seam. One line ("The magic is already inside.") and one gold
   plaque button ("Karibu ndani") carry the camera toward the gate as the doors swing open; it stops a
   few steps back, the open gate framed by its wall, looking in at the garden and its signpost, where
   "FILM SUNSET" and "Unforgettable outdoor movie experience" appear with a "Walk In" plaque. Walking
   in carries the camera on through the doorway into the garden and hands over to the walk-in.
   Scrolling is locked until then.
2. The walk-in (`WalkInChapter`): after "Walk In", one continuous 6 s take in the same place: the camera walks on
   through the open doors (wall and doors pass out of frame), across the lawn toward the tents as dusk settles,
   and the tents come sharp as it reaches them, where "Karibu ndani" appears with Continue. It plays by itself; scrolling or dragging
   scrubs it both ways; Skip jumps to the end. Continue (`onWalkInComplete`) is the hook for the next step, not
   built yet. Reduced motion: the end frame, still.
3. The night: a short moment about what a Film Sunset evening is like.
4. Choose your night: the visitor sees the upcoming night and its ticket link.
5. Finale: a warm closing scene with the ticket link and social links.

## Always present
- The Film Sunset logo, top left, in every chapter.
- Tickets button, visible in every chapter (hidden for now, on request, 2026-12-12; it comes back later).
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

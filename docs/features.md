# Features

This is a first skeleton of the journey. Details will be filled in as the project grows.

## Main goal
Let the visitor feel they have stepped into a Film Sunset night, then make it easy to
get the ticket link.

## The journey (working draft)
Each step is one chapter, one file in `src/components/chapters/`.

1. Gate (the landing): a round wooden gate, its doors slightly ajar on a glimpse of the garden, in an old stone garden wall at golden hour,
   with light glowing through its seam. One line ("The magic is already inside.") and one gold
   simple ticket ("Karibu ndani") carry the camera toward the gate as the doors swing open; it stops a
   few steps back, the open gate framed by its wall, looking in at the event grounds (lawn and tents), where
   "FILM SUNSET" and "Unforgettable outdoor movie experience" appear with a "Step In" ticket (once "Walk In"), in clear sky above
   the whole stone arch.
2. Karibu ndani (`KaribuNdaniChapter`): "Walk In" hands over to the user's clip, which starts on the very picture the
   landing shows and walks through the doorway, past the tents and the lantern-lit hedge arch (smoothed through its
   turn), while the sun sets from golden hour to dusk, and on into the tunnel: the camera dives into its glow, lantern
   light fills the screen, and the hero appears out of it (2026-12-19; the "Karibu ndani" card with Continue that held
   the walk at the arch is gone). Escape goes straight to the hero. Reduced motion, or a video that cannot play: two
   stills (tents, then the arch tunnel, each kept in view on a phone) fade in, then the hero. After the landing the logo has its soft light pool. Golden-hour light builds as the walk steps onto the field. The walk fills
   every screen, a phone too, its view following what matters; the arch is framed on every screen.
   There is no Skip button (removed on request, 2026-12-22).
3. The hero (`HeroChapter`, 2026-12-19): a night session (the crowd facing the lit Film Sunset screen under festoon
   lights), still and dimmed, only its bulbs twinkling, the screen bright. Film Sunset speaks straight to the visitor
   (no "What is" title): "Stay for the whole evening.", "Picture it" and a short paragraph to picture the night,
   a line on private screenings with "Talk to us" (the link is a placeholder until the real one is given), then four
   photo cards (Bring your people; Get comfortable; Play, eat, wander; Then, the film) in a row (straight on a wide screen, curved on a phone) that scrolls
   sideways, under the sunset night glow. "Keep scrolling" at the bottom leads on.
   Scrolling zooms into the big screen while the words and cards slide away sideways.
   Close up it fades off and the next section appears there, as one connected page: free scrolling up and down, with a scrollbar at the right.
4. "Watch it come alive" (`ComeAliveChapter`, 2026-12-21): choose a place (Spotlight, Samawi Rooftop, Jacaranda Nairobi,
   Jacaranda Diani, Nairo-Bae, Africa House, Tamarind, Tigoni, AfriClan) or a part of the night (Cinema, Moments,
   Games, Vendors, Live Performance, Food) and it shows on the big screen; the parts of the night are slideshows, and pressing the screen moves on to the next photo. Spotlight plays the NTV interview, with sound; press the
   screen to pause, a small button for the sound, its cover (the directors and the host together) while it loads and at its end, with "Watch again". The other videos are still to come: until then a
   part shows a photo, or "Video coming soon" where there is none, as for the other places.
5. Choose your night: the visitor sees the upcoming night and its ticket link.
6. Finale: a warm closing scene with the ticket link and social links.

## Always present
- The Film Sunset logo, top left, in every chapter.
- Ticket button beside the sound switch once the gate is open (see Reserve your evening).
- Scroll cue when scrolling is needed.
- Sound on and off toggle, with sound off by default.
- The Escape key skips the doors and the walk (no button for it).

## Events stage (`EventsChapter`, 2026-12-22)
- After "Watch it come alive": every event in `src/content/events.ts`, past ones marked sold out. A closed red curtain
  comes first; scrolling on opens it and the page ends there (2026-12-26). Pressing an event brings the spotlight, its poster, details and ticket link. To add an event: its poster in
  `public/images/events/` and an entry in `events.ts`; places on the floor are worked out from the number of events.

## Site sound (2026-12-22, on request)
- A round djembe drum icon at the top right of every screen: orange, tapping gently and giving off waves while the sound
  plays; grey with a line through it when off. With reduced motion it holds still.
- The sound begins softly with the first press on the page (browsers allow none before). Turned off, it stays off on
  later visits too. It fades in and out, waits while a video with sound plays on the big screen, and stops while the
  tab is hidden.
- The file is the user's track (`public/audio/evening-track.mp3`, given 2026-12-26), repeating as its music ends (`endsAt`, before the silence at the end of the file), for the local site for now; a new one goes in
  `public/audio/` and `src/content/sound.ts`.

## Ticket window (2026-12-22, on request)
- "Get your ticket" opens the event's Hustle Sasa page over the stage, so nobody leaves the site: on a laptop half the
  screen, sliding in at the side away from the poster, which stays in the light; on a phone the full screen. At its top:
  the event's name, "Open in Hustle Sasa" (a new tab) and Close (Escape or a press outside closes it too). Closed half-way, it is as it was when opened again.
- The page inside is Hustle Sasa's own; the site sees nothing of what is typed there. If a payment step refuses to run
  inside another site, "Open in Hustle Sasa" is the way through.

## Reserve your evening (2026-12-22, on request)
- Once "Karibu ndani" has opened the gate, "Reserve your evening" stands at the top right, always left of the sound switch. It fades away on
  Upcoming events, where each event has its own ticket button, and is back when the visitor scrolls up.
- Pressed, it glides the visitor on to Upcoming events by itself, through the sections still ahead: from the hero through
  "Watch it come alive" and the opening curtain (about 7 s), from there straight on (about 5 s). From the open gate the whole walk through
  the grounds plays first, as after "Walk In", then the hero shows for a moment and the glide begins.
- There the spotlight goes to the next event on sale (`nextOnSale` in `content/events.ts`), with its "Get your ticket".
- The visitor's own scroll or touch stops the glide at once. Reduced motion: a quick change instead.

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

// All site wording. Components receive these strings as props and never hold text themselves.

export const copy = {
  brandName: "Film Sunset",
  meta: {
    title: "Film Sunset",
    description: "Outdoor cinema under the sunset sky.",
  },
  header: {
    /** Beside the sound switch, once the gate is open. */
    reserveLabel: "Reserve your evening",
    soundLabel: "Sound",
    soundOnHint: "Turn sound on",
    soundOffHint: "Turn sound off",
  },
  scrollCue: {
    label: "Scroll to continue",
  },
  gate: {
    headline: { lead: "The magic is already", glow: "inside." },
    imageAlt: "A round wooden gate, closed, in an old stone garden wall at golden hour, with light glowing through its seam.",
    actionLabel: "Karibu ndani",
    brandTitle: { lead: "Film", glow: "Sunset" },
    brandTagline: "Unforgettable outdoor movie experience",
    walkInLabel: "Step In",
    gardenAlt: "The round gate swung open onto the event grounds: a long lawn at golden hour, with tents and a small arch on the horizon.",
  },
  karibuNdani: {
    label: "Walking in through the gate, across the garden past the tents and lamps, to the lantern-lit arch tunnel",
    /** Reduced motion, or when the video cannot play: these stills fade one into the next. */
    stillsAlt: [
      "A row of market tents with lamps on the lawn at dusk.",
      "A hedge archway hung with glowing lanterns, a path leading inside.",
    ],
  },
  /**
   * Through the tunnel: the hero. No title (on request, 2026-12-19): Film Sunset speaks straight to the visitor about
   * what an evening with it is, then offers a night of their own.
   */
  hero: {
    imageAlt: "A night session: an audience on hay bales and blankets on a hillside lawn at dusk, facing the big Film Sunset screen, under strings of glowing festoon lights.",
    /**
     * A bold headline, then one short paragraph that lets the visitor picture a whole, wholesome evening with their
     * people (on request, 2026-12-19: the vendors, the outdoor games, a cozy movie under the stars; not about the
     * screen), spoken by Film Sunset to the visitor. Never a "What is" title.
     */
    /** The headline in two parts: the second is set in the sunset's colours, so the promise is what catches the eye. */
    headline: { lead: "Stay for the", glow: "whole evening." },
    /** A small lead-in over the story, inviting the visitor to imagine it. */
    storyLead: "Picture it",
    /** The story, one paragraph (on request, 2026-12-21: never a list), split only where a phrase is set in gold. */
    story: [
      { text: "You and your friends on a blanket as " },
      { text: "the sky turns gold", gold: true },
      { text: ", browsing vendors with great finds, laughing over " },
      { text: "outdoor games", gold: true },
      { text: ", then settling in, cozy, for " },
      { text: "a movie under the stars", gold: true },
      { text: "." },
    ],
    /** The evening as moments, each a photo card, in the order the night goes (alt, title, one line). */
    moments: [
      {
        alt: "Women laughing together on blankets on the lawn.",
        title: "Bring your people",
        line: "Find your spot on the lawn as the sky turns gold.",
      },
      {
        alt: "Two friends relaxing on bean bags and blankets on the lawn, paper lanterns and bunting behind them.",
        title: "Get comfortable",
        line: "Bean bags, blankets and hay bales. Settle in for the night.",
      },
      {
        alt: "Friends sharing a picnic on blankets beside the vendors' tents.",
        title: "Play, eat, wander",
        line: "Games, food from the vendors and new friends on the next blanket.",
      },
      {
        alt: "Two people side by side on the lawn, facing the big screen.",
        title: "Then, the film",
        line: "The screen lights up and we watch together under the open sky.",
      },
    ],
    /** Names the row of moment cards for screen readers. */
    momentsLabel: "A Film Sunset evening, moment by moment",
    /** Under the story: the question first, then "Talk to us" as its answer (on request, 2026-12-21). */
    privateQuestion: "Planning a private screening?",
    contactLabel: "Talk to us",
    /** At the foot of the hero: there is more below (on request, 2026-12-21). */
    keepScrolling: "Keep scrolling",
  },
  /**
   * After the hero: the big screen, and what to watch on it. Only the title speaks (on request, 2026-12-21): no
   * instructions, the buttons and cards show by themselves that they can be pressed.
   */
  comeAlive: {
    title: { lead: "Watch it", glow: "come alive." },
    imageAlt: "Guests on hay bales at night, facing the big Film Sunset screen under string lights.",
    placesLabel: "Where Film Sunset has been",
    /** In the user's order. Spotlight is the NTV interview. */
    places: [
      { id: "spotlight", name: "Spotlight" },
      { id: "samawi-rooftop", name: "Samawi Rooftop" },
      { id: "jacaranda-nairobi", name: "Jacaranda Nairobi" },
      { id: "jacaranda-diani", name: "Jacaranda Diani" },
      { id: "nairo-bae", name: "Nairo-Bae" },
      { id: "africa-house", name: "Africa House" },
      { id: "tamarind", name: "Tamarind" },
      { id: "tigoni", name: "Tigoni" },
      { id: "africlan", name: "AfriClan" },
    ],
    partsLabel: "Parts of the night",
    parts: [
      { id: "cinema", name: "Cinema" },
      { id: "moments", name: "Moments" },
      { id: "games", name: "Games" },
      { id: "vendors", name: "Vendors" },
      { id: "performance", name: "Live Performance" },
      { id: "food", name: "Food" },
    ],
    /** On the big screen for a choice whose video has not arrived yet. */
    videoSoon: "Video coming soon",
    /** Read out for the screen while pictures show on it. */
    nextPicture: "Next picture",
    video: {
      loading: "One moment",
      failed: "This video could not play",
      play: "Play",
      pause: "Pause",
      again: "Watch again",
      soundOn: "Unmute",
      soundOff: "Mute",
    },
    /** At its foot since the events stage follows it (2026-12-22). */
    keepScrolling: "See upcoming events",
  },
  /** The stage after it: one spotlight, and the events lying on the floor (the events themselves: content/events.ts). */
  events: {
    title: { lead: "Upcoming", glow: "events" },
    /** Before the closed curtain. */
    keepScrolling: "Keep scrolling",
    ticketLabel: "Get your ticket",
    /** The window the ticket page opens in. */
    ticketWindow: { openInLabel: "Open in Hustle Sasa", closeLabel: "Close", loadingLabel: "Opening the ticket page" },
    soldOut: "Sold out",
    /** After a date, under a poster on the floor. */
    statusOpen: "tickets on sale",
    statusSoldOut: "sold out",
  },
} as const;

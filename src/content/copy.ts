// All site wording. Components receive these strings as props and never hold text themselves.

export const copy = {
  brandName: "Film Sunset",
  meta: {
    title: "Film Sunset",
    description: "Outdoor cinema under the sunset sky.",
  },
  header: {
    ticketLabel: "Tickets",
  },
  scrollCue: {
    label: "Scroll to continue",
  },
  gate: {
    headline: "The popcorn is already popping.",
    imageAlt: "Wooden garden doors in a flowering fence at sunset, with warm light glowing between them.",
    actionLabel: "Come In",
    skipLabel: "Skip",
    brandTitle: "FILM SUNSET",
    brandTagline: "Unforgettable outdoor movie experience",
    walkInLabel: "Walk In",
    groundsAlt: "A picnic lawn at sunset with blankets and cushions facing a big outdoor cinema screen.",
  },
  arrival: {
    body: "Golden hour. Find a spot on the grass and let the sky do the rest.",
  },
  screen: {
    heading: "Then the screen lights up",
    body: "One big screen, an open sky, and a film worth staying out for.",
  },
} as const;

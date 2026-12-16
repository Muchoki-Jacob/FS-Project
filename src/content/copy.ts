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
    headline: "The magic is already inside.",
    imageAlt: "A round wooden gate, closed, in an old stone garden wall at golden hour, with light glowing through its seam.",
    actionLabel: "Karibu ndani",
    skipLabel: "Skip",
    brandTitle: "FILM SUNSET",
    brandTagline: "Unforgettable outdoor movie experience",
    walkInLabel: "Walk In",
    gardenAlt: "The round gate swung open onto a sunny garden lawn, with tents, bunting and a signpost to cinema, food, games, vendors and art.",
  },
  walkIn: {
    label: "Walking in through the gate to the garden at sunset",
    skipLabel: "Skip",
    /** At the glowing arch, where the walk stops. */
    welcome: "Karibu ndani",
    continueLabel: "Continue",
  },
} as const;

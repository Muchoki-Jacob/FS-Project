// Shared button looks: the ticket button's signature shape and the quiet secondary style.

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream";

// The signature pill shape of the Tickets button. The ring and shadow keep
// the shape visible over any sky colour behind it.
const SIGNATURE_SHAPE = `inline-block rounded-full px-5 py-2 font-label text-sm uppercase tracking-widest shadow-md shadow-ink/40 ring-2 ring-ink/50 transition duration-300 hover:brightness-110 ${FOCUS_RING}`;

/** The Tickets button only: its own bold colour, used by nothing else, so it stands out in every scene. */
export const TICKET_BUTTON_CLASS = `${SIGNATURE_SHAPE} bg-ticket text-cream`;

/** A low-key secondary action, such as Skip. */
export const QUIET_BUTTON_CLASS = `inline-block rounded-full border border-cream/40 bg-ink/60 px-4 py-1.5 font-label text-xs uppercase tracking-widest text-cream transition duration-300 hover:bg-ink/80 ${FOCUS_RING}`;

/** The main next step on a scene (not the ticket link), such as Continue: a cream pill with dark text. */
export const ACTION_BUTTON_CLASS = `inline-block rounded-full bg-cream px-6 py-2.5 font-label text-sm uppercase tracking-widest text-ink shadow-md shadow-ink/40 transition duration-300 hover:brightness-105 ${FOCUS_RING}`;

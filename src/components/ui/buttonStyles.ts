// Shared button looks. Every main action is one family: sunset orange with navy capitals, lightly rounded, turning pink with
// a soft glow under the pointer. Also the gate's ticket card and the round icon.

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream";

const MAIN_ACTION = `inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-accent font-display leading-none tracking-wider text-ink transition duration-300 hover:bg-blossom-pink hover:shadow-(--action-glow-hover) active:scale-[0.97] ${FOCUS_RING}`;
/** For a control drawn smaller than 44 px: its unseen edge takes the tap up to that size. */
const TAP_ROOM = "relative after:absolute after:-inset-1";

/** The header's "Reserve your evening": small, beside the sound switch and as tall as it (on request, 2026-12-22). */
export const RESERVE_BUTTON_CLASS = `${MAIN_ACTION} ${TAP_ROOM} h-9 px-3 pt-0.5 text-base shadow-md shadow-ink/30 sm:h-10 sm:px-4 sm:text-lg`;

/** The gate's main action, a simple ticket (ui/GateButton.tsx): small, never under 44 px tall to tap; it lifts when pointed at. */
export const GATE_CARD_CLASS = `block w-(--gate-card-width) cursor-pointer rounded-lg filter-(--gate-card-lift) transition-transform duration-200 hover:-translate-y-1 active:translate-y-0.5 active:scale-[0.97] ${FOCUS_RING}`;

/** The size of an event's ticket link and of "Sold out" in its place: only as wide as its words, 44 px tall to tap. */
export const EVENT_ACTION_SIZE = "inline-flex min-h-11 items-center justify-center rounded-lg px-5 pt-0.5 font-display text-xl leading-none tracking-wider";
/** The ticket action in an event's details. */
export const EVENT_TICKET_CLASS = `${MAIN_ACTION} min-h-11 px-5 pt-0.5 text-xl`;

/** A small round icon on its own over any scene, such as the sound switch: dark glass. Its colour and edge are its own. */
export const ICON_BUTTON_CLASS = `${TAP_ROOM} grid size-9 cursor-pointer place-items-center rounded-full border bg-ink/80 shadow-md shadow-ink/30 backdrop-blur-sm transition duration-300 hover:bg-ink sm:size-10 ${FOCUS_RING}`;

/** In a window's bar: a link out, and the round close button, each 44 px to tap. */
export const WINDOW_LINK_CLASS = `inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-3 font-label text-sm font-semibold text-accent underline-offset-4 hover:underline ${FOCUS_RING}`;
export const WINDOW_CLOSE_CLASS = `grid size-11 shrink-0 cursor-pointer place-items-center rounded-full font-label text-2xl leading-none text-cream transition-colors duration-300 hover:bg-cream/15 ${FOCUS_RING}`;

/** The main next step on a light surface, such as a moment card: the same button, its focus edge dark. */
export const ACTION_ON_LIGHT_CLASS = `${MAIN_ACTION} min-h-11 px-5 pt-0.5 text-lg focus-visible:outline-ink`;

/** A warm invitation over a night scene, such as "Talk to us": the same button with a soft glow around it. */
export const ACTION_GLOW_CLASS = `group ${MAIN_ACTION} min-h-11 gap-2 px-4 pt-0.5 text-lg shadow-(--action-glow) sm:px-6 sm:text-xl`;

/** The main next step on a scene, such as Continue. */
export const ACTION_BUTTON_CLASS = `${MAIN_ACTION} min-h-12 px-7 pt-0.5 text-xl shadow-md shadow-ink/40`;

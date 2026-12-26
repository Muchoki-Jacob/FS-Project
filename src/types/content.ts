// Shared shapes for content data (events and links), used by src/content and the components that read it.

export type FilmNight = {
  id: string;
  title: string;
  /** ISO 8601 date, e.g. "2027-06-21". */
  date: string;
  /** The date as it is read out in full, and in short under a poster on the floor. */
  day: string;
  shortDay: string;
  venue: string;
  time: string;
  prices: readonly TicketPrice[];
  poster: EventPoster;
  soldOut: boolean;
  ticketUrl: string;
};

/** An event on the stage: in the light, stepped aside while another is, or lying in its place before any is chosen. */
export type StageState = "lit" | "aside" | "lying";

export type TicketPrice = { readonly name: string; readonly price: string };

/** A poster's picture. `focus` is the height (0 to 1) of the middle of the round piece shown while it lies on the floor. */
export type EventPoster = {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
  readonly focus: number;
};

/** A title in two parts: the second is set in the sunset's colours. */
export type Title = { readonly lead: string; readonly glow: string };

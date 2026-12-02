// Shared shapes for content data (events and links), used by src/content and the components that read it.

export type FilmNight = {
  id: string;
  title: string;
  /** ISO 8601 date, e.g. "2027-06-21". */
  date: string;
  venue: string;
  ticketUrl: string;
};

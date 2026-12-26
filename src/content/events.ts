// Film Sunset nights on the events stage, in date order, past ones too (marked sold out). The posters are the user's.
import type { FilmNight } from "@/types/content";
import { links } from "./links";

const POSTERS = "/images/events";

export const events: readonly FilmNight[] = [
  {
    id: "may-i-take-your-order",
    title: "May I Take Your Order?",
    date: "2026-11-07",
    day: "Saturday 7 November 2026",
    shortDay: "7 November",
    venue: "Samawi Terrace, Karen",
    time: "2:00 PM",
    prices: [{ name: "Ticket", price: "KSh 2,500" }],
    poster: {
      src: `${POSTERS}/may-i-take-your-order.jpg`,
      width: 565,
      height: 710,
      alt: "Rooftop cinema poster: May I Take Your Order? at Samawi Terrace, Karen, 7 November 2026.",
      focus: 0.475,
    },
    soldOut: true,
    ticketUrl: links.tickets,
  },
  {
    id: "tigoni-life",
    title: "Tigoni Life",
    date: "2027-01-30",
    day: "Saturday 30 January 2027",
    shortDay: "30 January",
    venue: "Lake House Tigoni",
    time: "Gates open 2:00 PM",
    prices: [
      { name: "Early bird", price: "KSh 3,000" },
      { name: "Advance", price: "KSh 3,500" },
      { name: "Couple", price: "KSh 6,500" },
      { name: "Group of five", price: "KSh 14,000" },
    ],
    poster: {
      src: `${POSTERS}/tigoni-life.jpg`,
      width: 609,
      height: 713,
      alt: "Tigoni Life poster: Film Sunset at Lake House Tigoni, 30 January 2027, theme Pop of Color.",
      focus: 0.57,
    },
    soldOut: false,
    ticketUrl: links.tigoniLifeTickets,
  },
];

/** The next event with tickets on sale, if there is one. */
export const nextOnSale = events.find((event) => !event.soldOut);

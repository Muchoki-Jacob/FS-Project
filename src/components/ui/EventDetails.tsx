// The lit event's details beside its poster: when and where, what it costs, and its ticket link, or "Sold out" in the
// link's place. On a phone the poster above already carries the name, so it is only read out.
import type { TicketPrice } from "@/types/content";
import { TicketButton } from "./TicketButton";
import { EVENT_ACTION_SIZE } from "./buttonStyles";

type EventDetailsProps = {
  name: string;
  /** The day, the place and the time, a line each. */
  lines: readonly string[];
  prices: readonly TicketPrice[];
  /** The ticket link; null when sold out. */
  ticketUrl: string | null;
  /** Shows the ticket page within the site. */
  onTickets: () => void;
  ticketLabel: string;
  soldOutLabel: string;
  side: "left" | "right";
};

export function EventDetails({ name, lines, prices, ticketUrl, onTickets, ticketLabel, soldOutLabel, side }: EventDetailsProps) {
  return (
    <div data-side={side} className="stage-details pointer-events-auto absolute z-3 text-cream portrait:text-center max-[47.5rem]:text-center">
      <h3 className="text-balance font-display text-(length:--stage-name-size) leading-none tracking-wide portrait:sr-only max-[47.5rem]:sr-only">{name}</h3>
      <p className="mt-3 text-(length:--stage-text-size) leading-normal text-cream/90 portrait:mt-0 portrait:leading-snug max-[47.5rem]:mt-0 max-[47.5rem]:leading-snug">
        {lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
      <dl className="stage-prices mt-4 grid gap-1 text-(length:--stage-price-size)">
        {prices.map(({ name: kind, price }) => (
          <div key={kind} className="flex justify-between gap-3 first:text-[1.12em] first:text-accent">
            <dt>{kind}</dt>
            <dd className="font-semibold tabular-nums">{price}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 portrait:mt-2 max-[47.5rem]:mt-2">
        {ticketUrl ? (
          <TicketButton href={ticketUrl} label={ticketLabel} onOpen={onTickets} />
        ) : (
          <p className={`${EVENT_ACTION_SIZE} bg-night-deep/60 ring-2 ring-inset ring-cream/40`}>{soldOutLabel}</p>
        )}
      </div>
    </div>
  );
}

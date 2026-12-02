// Site header: brand name on the left and the always-visible Tickets button on the right.
import { TicketButton } from "./TicketButton";

type HeaderProps = {
  brandName: string;
  ticketLabel: string;
  ticketHref: string;
};

export function Header({ brandName, ticketLabel, ticketHref }: HeaderProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-10 flex items-center justify-between px-6 py-4">
      <span className="font-display text-xl text-cream">{brandName}</span>
      <TicketButton href={ticketHref} label={ticketLabel} />
    </header>
  );
}

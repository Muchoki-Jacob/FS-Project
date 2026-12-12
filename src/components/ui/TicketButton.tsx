// The ticket action: a link to the ticket page, styled as the site's signature button.
import { TICKET_BUTTON_CLASS } from "./buttonStyles";

type TicketButtonProps = {
  href: string;
  label: string;
};

export function TicketButton({ href, label }: TicketButtonProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={TICKET_BUTTON_CLASS}>
      {label}
    </a>
  );
}

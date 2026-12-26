// An event's ticket action: a link to its ticket page. With `onOpen` a plain press opens the page within the site instead;
// opening it in a new tab still works as on any link.
import type { MouseEvent } from "react";
import { EVENT_TICKET_CLASS } from "./buttonStyles";

type TicketButtonProps = {
  href: string;
  label: string;
  onOpen?: () => void;
};

export function TicketButton({ href, label, onOpen }: TicketButtonProps) {
  const press = (event: MouseEvent) => {
    if (!onOpen || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    onOpen();
  };
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" onClick={press} className={EVENT_TICKET_CLASS}>
      {label}
    </a>
  );
}

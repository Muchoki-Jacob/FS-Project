// The signature ticket action: a link to the ticket page, styled as the site's main tactile button.

type TicketButtonProps = {
  href: string;
  label: string;
};

export function TicketButton({ href, label }: TicketButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-full bg-sunset-orange px-5 py-2 font-label text-sm uppercase tracking-widest text-ink transition duration-300 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
    >
      {label}
    </a>
  );
}

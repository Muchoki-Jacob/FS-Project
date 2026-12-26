"use client";
// The ticket seller's own page, shown over the site (half of a laptop's screen, at one side; all of a phone's), so buying
// a ticket never leaves it (on request, 2026-12-22). Its bar carries the event's name, a link to the same page on the
// seller's site, and Close. Once opened it stays loaded while closed, so a visitor who closes it half-way finds it as
// they left it.
import { useRef, useState, type MouseEvent } from "react";
import { useModal } from "@/hooks/useModal";
import { WINDOW_CLOSE_CLASS, WINDOW_LINK_CLASS } from "./buttonStyles";

type TicketWindowProps = {
  open: boolean;
  onClose: () => void;
  /** The side of a wide screen it opens at. */
  side: "left" | "right";
  title: string;
  /** The ticket page. */
  url: string;
  /** "Open in ...": the seller's site itself. */
  openInLabel: string;
  closeLabel: string;
  loadingLabel: string;
};

/** What the page may use from inside the window: a saved card or phone wallet, and copying a payment code. */
const ALLOWED = "payment; clipboard-write";

/** Where it stands, and where it slides in from. */
const SIDE = {
  left: "ml-0 mr-auto [--window-from:-100%]",
  right: "ml-auto mr-0 [--window-from:100%]",
} as const;

export function TicketWindow({ open, onClose, side, title, url, openInLabel, closeLabel, loadingLabel }: TicketWindowProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [loaded, setLoaded] = useState(false);
  useModal(dialogRef, open);
  /** Only a press on the dark around the window lands on the dialog itself. */
  const pressAround = (event: MouseEvent) => {
    if (event.target === dialogRef.current) onClose();
  };
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="ticket-window-title"
      onClose={onClose}
      onClick={pressAround}
      className={`pointer-events-auto my-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-night-deep p-0 text-cream open:animate-window-in backdrop:bg-(--window-shade) lg:w-1/2 lg:shadow-(--moment-shadow) ${SIDE[side]}`}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-2 pb-2 pl-4 pr-2 pt-[max(0.5rem,env(safe-area-inset-top))] lg:pl-6">
          <h2 id="ticket-window-title" className="min-w-0 flex-1 truncate font-display text-2xl tracking-wide">
            {title}
          </h2>
          <a href={url} target="_blank" rel="noopener noreferrer" className={WINDOW_LINK_CLASS}>
            {openInLabel}
            <span aria-hidden="true">&#8599;</span>
          </a>
          <button type="button" onClick={onClose} aria-label={closeLabel} className={WINDOW_CLOSE_CLASS}>
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
        <div className="relative flex-1 bg-cream">
          {!loaded && (
            <p role="status" className="absolute inset-0 grid place-items-center font-label text-ink">
              {loadingLabel}
            </p>
          )}
          <iframe src={url} title={title} allow={ALLOWED} onLoad={() => setLoaded(true)} className="absolute inset-0 size-full" />
        </div>
      </div>
    </dialog>
  );
}

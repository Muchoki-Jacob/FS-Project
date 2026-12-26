// The gate's main action ("Karibu ndani", then "Step In") as a simple cinema ticket to pick up: only its words, sun rays, a
// few stars and a coloured end. It lifts when pointed at and presses in. As wide as --gate-card-width, set by its place.
import { useId } from "react";
import { raysPath, starPath, ticketPath } from "@/lib/ticketShape";
import { GATE_CARD_CLASS } from "./buttonStyles";

type GateButtonProps = {
  label: string;
  onClick: () => void;
  visible: boolean;
  fadeSeconds: number;
  /** Wait this long before fading in (never before fading out), e.g. so text above is read first. */
  fadeInDelaySeconds?: number;
  /** The first step on the page: a slow, soft warm glow invites the click (a still glow with reduced motion). */
  inviting?: boolean;
};

// The ticket in its own units: a strip with stars at the left, the words, and the coloured end at the right.
const PAPER = { width: 440, height: 164, bite: 22, scallops: 5 };
const MIDDLE = PAPER.height / 2;
const STRIP = 46;
const STUB = 342;
const WORDS_X = (STRIP + STUB) / 2;
const TICKET = ticketPath(PAPER);
const RAYS = raysPath(WORDS_X, MIDDLE, 11, PAPER.width);
const STAR = starPath(9);
/** Stars above and below each end's bite, and one between them on the coloured end. */
const STAR_ROWS = [30, PAPER.height - 30];
const STUB_X = (STUB + PAPER.width) / 2 - 6;
/** A label longer than this stands on two lines, so its letters stay large. */
const ONE_LINE = 8;
const LINE_HEIGHT = 56;

export function GateButton({ label, onClick, visible, fadeSeconds, fadeInDelaySeconds = 0, inviting = false }: GateButtonProps) {
  const paper = useId();
  const lines = label.length > ONE_LINE ? label.split(" ") : [label];
  return (
    // The fade is on the wrapper and the glow on its own layer, so neither slows the ticket's answer to a press.
    <div
      inert={!visible}
      className={`pointer-events-auto shrink-0 transition-opacity ${visible ? "opacity-100" : "opacity-0"}`}
      style={{ transitionDuration: `${fadeSeconds}s`, transitionDelay: `${visible ? fadeInDelaySeconds : 0}s` }}
    >
      <div className={inviting ? "filter-(--gate-button-glow-high) motion-safe:animate-gate-button-invite" : ""}>
        <button type="button" onClick={onClick} aria-label={label} className={GATE_CARD_CLASS}>
          <svg viewBox={`0 0 ${PAPER.width} ${PAPER.height}`} aria-hidden="true" className="block h-auto w-full">
            <clipPath id={paper}>
              <path d={TICKET} />
            </clipPath>
            <g clipPath={`url(#${paper})`}>
              <rect width={PAPER.width} height={PAPER.height} className="fill-gate-button" />
              <path d={RAYS} className="fill-gate-button-ray" />
              <rect x={STUB} width={PAPER.width - STUB} height={PAPER.height} className="fill-gate-button-end" />
            </g>
            <path d={STAR} transform={`translate(${STUB_X} ${MIDDLE})`} className="fill-gate-button" />
            <path d={`M${STRIP} 8 V${PAPER.height - 8}`} className="stroke-gate-button-ink/60" strokeWidth={2.5} strokeDasharray="7 6" />
            <path d={`M${STUB} 6 V${PAPER.height - 6}`} className="stroke-gate-button" strokeWidth={3} strokeDasharray="7 6" />
            {STAR_ROWS.map((y) => (
              <g key={y}>
                <path d={STAR} transform={`translate(${STRIP / 2 + 3} ${y})`} className="fill-gate-button-ink" />
                <path d={STAR} transform={`translate(${STUB_X} ${y})`} className="fill-gate-button" />
              </g>
            ))}
            <text textAnchor="middle" className="fill-gate-button-ink font-display text-[60px] tracking-[0.05em]">
              {lines.map((line, row) => (
                <tspan key={line} x={WORDS_X} y={MIDDLE + 21 + (row - (lines.length - 1) / 2) * LINE_HEIGHT}>
                  {line}
                </tspan>
              ))}
            </text>
          </svg>
        </button>
      </div>
    </div>
  );
}

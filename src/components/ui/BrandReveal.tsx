// The brand, revealed in the scene: a large cream title and a smaller line beneath it, with the next action below.
import type { ReactNode } from "react";

// Sizes follow the screen's width, within readable limits.
const TITLE_SIZE = "clamp(2.5rem, 9cqw, 7rem)";
const TAGLINE_SIZE = "clamp(1.1rem, 2.2cqw, 2rem)";

type BrandRevealProps = {
  title: string;
  tagline: string;
  visible: boolean;
  fadeSeconds: number;
  /** The action shown under the text (it manages its own fade). */
  children: ReactNode;
};

// The text sits in the sky and the action down on the lawn, so neither covers the big screen between them.
// A soft dark pool behind the text keeps cream lettering readable over the bright sky.
export function BrandReveal({ title, tagline, visible, fadeSeconds, children }: BrandRevealProps) {
  return (
    <div className="@container pointer-events-none fixed inset-0 z-10 flex flex-col items-center justify-between pb-[14vh] pt-[8vh]" inert={!visible}>
      <div
        className={`flex flex-col items-center gap-(--space-sm) bg-radial from-ink/55 to-transparent to-70% px-(--space-xl) py-(--space-lg) text-center font-display text-cream text-shadow-lift transition-opacity ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        style={{ transitionDuration: `${fadeSeconds}s` }}
      >
        <h2 className="font-bold uppercase leading-none tracking-[0.12em]" style={{ fontSize: TITLE_SIZE }}>
          {title}
        </h2>
        <p className="font-semibold italic" style={{ fontSize: TAGLINE_SIZE }}>
          {tagline}
        </p>
      </div>
      {children}
    </div>
  );
}

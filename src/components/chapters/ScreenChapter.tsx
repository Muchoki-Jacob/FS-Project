"use client";
// Screen chapter: the big screen lights up in front of the visitor, with one short message.
import { useRef } from "react";
import { copy } from "@/content/copy";
import { screenFrameAt } from "@/animations/screenTimeline";
import { useSectionProgress } from "@/hooks/useSectionProgress";
import { useSceneSlot } from "@/lib/sceneTunnel";
import { CinemaScreen } from "@/components/scene/CinemaScreen";
import { TextCard } from "@/components/ui/TextCard";

// How much scrolling this chapter takes: one screen of scrolling while the screen lights up.
const SECTION_LENGTH = "200vh";

export function ScreenChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const progress = useSectionProgress(sectionRef);
  const frame = screenFrameAt(progress);

  useSceneSlot(<CinemaScreen glow={frame.glow} />);

  return (
    <section ref={sectionRef} style={{ height: SECTION_LENGTH }}>
      {/* The card sits low so the lit screen stays visible above it. */}
      <div className="sticky top-0 flex h-screen items-end justify-center px-6 pb-28">
        <TextCard
          heading={copy.screen.heading}
          body={copy.screen.body}
          visible={frame.cardVisible}
        />
      </div>
    </section>
  );
}

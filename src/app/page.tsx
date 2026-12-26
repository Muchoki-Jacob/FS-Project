// Home page: lists the chapters in story order, plus the pieces that stay on screen throughout.
import { JourneyHeader } from "@/components/chapters/JourneyHeader";
import { JourneyScrollRail } from "@/components/chapters/JourneyScrollRail";
import { GateChapter } from "@/components/chapters/GateChapter";
import { KaribuNdaniChapter } from "@/components/chapters/KaribuNdaniChapter";
import { HeroChapter } from "@/components/chapters/HeroChapter";
import { ComeAliveChapter } from "@/components/chapters/ComeAliveChapter";
import { EventsChapter } from "@/components/chapters/EventsChapter";

export default function Home() {
  return (
    <>
      <JourneyHeader />
      <main>
        <GateChapter />
        <KaribuNdaniChapter />
        <HeroChapter />
        <ComeAliveChapter />
        <EventsChapter />
      </main>
      <JourneyScrollRail />
    </>
  );
}

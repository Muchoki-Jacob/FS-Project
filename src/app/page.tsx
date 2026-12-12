// Home page: lists the chapters in story order, plus the pieces that stay on screen throughout.
import { copy } from "@/content/copy";
import { links } from "@/content/links";
import { SceneCanvasLoader } from "@/components/scene/SceneCanvasLoader";
import { Header } from "@/components/ui/Header";
import { GateChapter } from "@/components/chapters/GateChapter";
import { ArrivalChapter } from "@/components/chapters/ArrivalChapter";
import { ScreenChapter } from "@/components/chapters/ScreenChapter";
import { JourneyScrollCue } from "@/components/chapters/JourneyScrollCue";

export default function Home() {
  return (
    <>
      <SceneCanvasLoader />
      <Header
        brandName={copy.brandName}
        ticketLabel={copy.header.ticketLabel}
        ticketHref={links.tickets}
      />
      <main>
        <GateChapter />
        <ArrivalChapter />
        <ScreenChapter />
      </main>
      <JourneyScrollCue />
    </>
  );
}

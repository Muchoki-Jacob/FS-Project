// Home page: lists the chapters in story order, plus the pieces that stay on screen throughout.
import { copy } from "@/content/copy";
import { brandLogo } from "@/content/brand";
import { Header } from "@/components/ui/Header";
import { GateChapter } from "@/components/chapters/GateChapter";
import { WalkInChapter } from "@/components/chapters/WalkInChapter";
import { JourneyScrollCue } from "@/components/chapters/JourneyScrollCue";

export default function Home() {
  return (
    <>
      <Header logoSrc={brandLogo.src} logoWidth={brandLogo.width} logoHeight={brandLogo.height} logoAlt={copy.brandName} />
      <main>
        <GateChapter />
        <WalkInChapter />
      </main>
      <JourneyScrollCue />
    </>
  );
}

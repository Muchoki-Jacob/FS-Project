// Home page: lists what is on screen, in order. Real chapters replace DevScrollCheck in Phase 3.
import { copy } from "@/content/copy";
import { links } from "@/content/links";
import { SceneCanvasLoader } from "@/components/scene/SceneCanvasLoader";
import { Header } from "@/components/ui/Header";
import { DevScrollCheck } from "@/components/chapters/DevScrollCheck";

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
        <DevScrollCheck />
      </main>
    </>
  );
}

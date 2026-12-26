// The words of every title on the site, all in one look (on request, 2026-12-22): tall capitals in cream, the last ones in the
// sunset's colours, with a thin navy edge that keeps them clear on a bright sky as on a night scene. Its heading sets the size.
import type { Title } from "@/types/content";

export function TitleWords({ lead, glow }: Title) {
  return (
    <span className="inline-block font-display leading-none tracking-wide text-cream filter-(--title-lift) [text-shadow:none]">
      {lead} <span className="bg-(image:--sunset-text) bg-clip-text text-transparent">{glow}</span>
    </span>
  );
}

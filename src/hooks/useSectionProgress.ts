// React hook that returns how far the visitor has scrolled through one section (0 to 1).
import { useEffect, useState, type RefObject } from "react";
import { watchSectionProgress } from "@/animations/scrollEngine";

export function useSectionProgress(sectionRef: RefObject<HTMLElement | null>): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    return watchSectionProgress(section, setProgress);
  }, [sectionRef]);

  return progress;
}

// React hook that picks the finished walk video for the screen's shape, following a turned phone or a resized window
// until the walk begins, then keeping the one that plays.
import { useEffect, useState } from "react";
import { walkVideos } from "@/content/walkVideos";
import { walkVideoFor } from "@/lib/walkFit";
import type { WalkVideo } from "@/types/karibuNdani";

export function useWalkVideo(chosen: boolean): WalkVideo | null {
  const [walk, setWalk] = useState<WalkVideo | null>(null);

  useEffect(() => {
    if (chosen) return;
    const pick = () => setWalk(walkVideoFor(walkVideos, window.innerWidth, window.innerHeight));
    pick();
    window.addEventListener("resize", pick);
    return () => window.removeEventListener("resize", pick);
  }, [chosen]);

  return walk;
}

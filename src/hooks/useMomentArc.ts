// Lays the hero's moment cards in their row (straight on a wide screen, curved on a smaller one) while the row is on screen: returns the ref for the row.
import { useEffect, useRef } from "react";
import { startMomentArc } from "@/animations/momentArc";

export function useMomentArc(active: boolean) {
  const rowRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const row = rowRef.current;
    if (!active || !row) return;
    return startMomentArc(row);
  }, [active]);
  return rowRef;
}

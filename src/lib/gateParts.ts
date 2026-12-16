// Finds the gate stage's moving parts (named by their data-gate-part attribute) inside the gate layer.
import type { GatePart } from "@/types/gate";

export function findGateParts(layer: ParentNode, part: GatePart): HTMLElement[] {
  return Array.from(layer.querySelectorAll<HTMLElement>(`[data-gate-part="${part}"]`));
}

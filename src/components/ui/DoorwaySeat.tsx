// Stands its content in the opening between the gate's open doors, at the place and width worked out for this screen.
import type { CSSProperties, ReactNode } from "react";
import type { Seat } from "@/lib/doorwaySeat";

export function DoorwaySeat({ seat, children }: { seat: Seat; children: ReactNode }) {
  const place = { left: seat.centreX, top: seat.bottom, "--gate-card-width": `${seat.width}px` } as CSSProperties;
  return (
    <div className="absolute -translate-x-1/2 -translate-y-full" style={place}>
      {children}
    </div>
  );
}

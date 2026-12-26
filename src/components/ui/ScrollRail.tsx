"use client";
// The page's scrollbar, laid over the scene at the right edge: a slim orange handle that shows where the visitor is on the
// page and can be dragged. The keyboard and screen readers scroll the page itself, so it is hidden from them.
import { useRef } from "react";
import { useScrollRail } from "@/hooks/useScrollRail";

type ScrollRailProps = {
  shown: boolean;
};

export function ScrollRail({ shown }: ScrollRailProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLSpanElement>(null);
  useScrollRail(railRef, handleRef, shown);
  return (
    <div
      ref={railRef}
      aria-hidden="true"
      className={`group fixed bottom-3 right-0 top-3 z-20 w-4 cursor-pointer touch-none transition-opacity duration-700 ${shown ? "" : "pointer-events-none opacity-0"}`}
    >
      <span className="absolute inset-y-0 right-1 w-1.5 rounded-full bg-(--scroll-track)" />
      <span
        ref={handleRef}
        className="absolute right-1 top-0 w-1.5 rounded-full bg-(--scroll-handle) transition-[width] duration-200 group-hover:w-2.5 group-active:w-2.5"
      />
    </div>
  );
}

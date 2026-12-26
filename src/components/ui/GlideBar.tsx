"use client";
// One glass bar of names to choose from: an orange highlight glides to whichever is pressed. Too long for the window
// (a phone), the names slide sideways inside the bar, their ends fading.
import { useRef } from "react";
import { useGlidingMark } from "@/hooks/useGlidingMark";
import type { Choice } from "@/types/comeAlive";

type GlideBarProps = {
  label: string;
  choices: readonly Choice[];
  chosen: string;
  onChoose: (id: string) => void;
};

export function GlideBar({ label, choices, chosen, onChoose }: GlideBarProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);
  useGlidingMark(rowRef, markRef, chosen);
  return (
    <div className="mx-auto w-fit max-w-[calc(100%-2.5rem)] overflow-hidden rounded-full border border-cream/20 bg-(--place-glass) p-1 shadow-(--place-bar-shadow) backdrop-blur-md">
      <div
        ref={rowRef}
        role="group"
        aria-label={label}
        className="relative flex overflow-x-auto overflow-y-hidden rounded-full [scrollbar-width:none] max-xl:[mask-image:linear-gradient(90deg,transparent,black_4%,black_88%,transparent)]"
      >
        <span
          ref={markRef}
          aria-hidden="true"
          className="absolute inset-y-0 left-0 rounded-full bg-(image:--choice-card-chosen) opacity-0 transition-[transform,width,opacity] duration-500 ease-out motion-reduce:transition-none"
        />
        {choices.map(({ id, name }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === chosen}
            onClick={() => onChoose(id)}
            className="relative min-h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 font-label text-sm font-semibold text-cream transition-colors duration-300 hover:bg-cream/15 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-cream aria-pressed:bg-transparent aria-pressed:text-ink portrait:px-3.5 portrait:text-[0.8125rem]"
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

// Lets each chapter place its 3D objects inside the one shared canvas while its text stays in the page.
// Chapters call useSceneSlot(<objects/>); SceneCanvas calls useSceneSlots() and renders them all.
import { useEffect, useId, useSyncExternalStore, type ReactNode } from "react";

export type SceneSlotEntry = readonly [id: string, content: ReactNode];

const slots = new Map<string, ReactNode>();
const listeners = new Set<() => void>();
const NO_SLOTS: readonly SceneSlotEntry[] = [];
let snapshot: readonly SceneSlotEntry[] = NO_SLOTS;

function publish(): void {
  snapshot = Array.from(slots.entries());
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Sends `content` into the shared canvas for as long as the calling component is mounted. */
export function useSceneSlot(content: ReactNode): void {
  const id = useId();

  useEffect(() => {
    slots.set(id, content);
    publish();
  }, [id, content]);

  useEffect(
    () => () => {
      slots.delete(id);
      publish();
    },
    [id],
  );
}

/** Everything chapters have sent into the canvas, in the order the chapters mounted. */
export function useSceneSlots(): readonly SceneSlotEntry[] {
  return useSyncExternalStore(subscribe, () => snapshot, () => NO_SLOTS);
}

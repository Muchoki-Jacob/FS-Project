// Which event the spotlight is on. The visitor chooses it (on request, 2026-12-26): a click, a tap or the keyboard's Enter
// brings the light; pointing alone does not.
import { useCallback, useState } from "react";

export function useSpotlight() {
  /** `turns` counts the choices, so the light's reach can play afresh for each. */
  const [light, setLight] = useState<{ on: string | null; turns: number }>({ on: null, turns: 0 });

  const shineOn = useCallback((id: string) => {
    setLight((now) => (now.on === id ? now : { on: id, turns: now.turns + 1 }));
  }, []);

  /** Back to the empty middle, every event lying down again. */
  const rest = useCallback(() => setLight((now) => (now.on === null ? now : { on: null, turns: now.turns })), []);

  return { lit: light.on, turns: light.turns, shineOn, rest };
}

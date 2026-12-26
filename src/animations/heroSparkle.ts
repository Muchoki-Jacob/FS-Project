// Festoon bulbs twinkling (the hero's, and the section's after it), worked out once: each its own pace, out of step with its neighbours. The same
// every visit (a fixed seed). The motion itself is CSS (twinkle in styles/globals.css), so it costs no script.
import { heroBulbGlow, heroLargeBulbs, heroMotion, heroSmallBulbs } from "@/content/hero";

/** One twinkling bulb: where it is and how big its glow (shares % of the photo), and its pace and offset (seconds). */
export type Twinkle = { x: number; y: number; size: number; seconds: number; delay: number };

// A small repeatable pseudo-random sequence (a linear congruential generator), so every visit is alike.
const LCG = { multiplier: 9301, increment: 49297, modulus: 233280 } as const;

function sequence(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * LCG.multiplier + LCG.increment) % LCG.modulus;
    return state / LCG.modulus;
  };
}

/** Spots in a photo (x %, y %) whose bulbs share one size of glow (%). */
type BulbGroup = { spots: readonly (readonly [number, number])[]; glow: number };

export function bulbTwinkles(groups: readonly BulbGroup[]): Twinkle[] {
  const random = sequence(heroMotion.seed);
  const { shortest, longest } = heroMotion.twinkle;
  const twinkle = ([x, y]: readonly [number, number], size: number): Twinkle => {
    const seconds = shortest + random() * (longest - shortest);
    // Started part-way through its breath, so the bulbs are out of step from the first moment.
    return { x, y, size, seconds, delay: -random() * seconds };
  };
  return groups.flatMap(({ spots, glow }) => spots.map((at) => twinkle(at, glow)));
}

export function heroTwinkles(): Twinkle[] {
  return bulbTwinkles([
    { spots: heroSmallBulbs, glow: heroBulbGlow.small },
    { spots: heroLargeBulbs, glow: heroBulbGlow.large },
  ]);
}

// Festoon bulbs twinkling over their own spots in a photo. Its parent must be the photo as drawn, and a CSS container.
// With reduced motion they hold still and lit.
import type { Twinkle } from "@/animations/heroSparkle";

export function Bulbs({ bulbs }: { bulbs: readonly Twinkle[] }) {
  return bulbs.map((bulb) => (
    <span
      key={`${bulb.x}-${bulb.y}`}
      aria-hidden="true"
      className="absolute -translate-1/2 rounded-full bg-(image:--hero-bulb-glow) mix-blend-screen motion-safe:animate-twinkle"
      style={{
        left: `${bulb.x}%`,
        top: `${bulb.y}%`,
        width: `${bulb.size}cqw`,
        height: `${bulb.size}cqw`,
        animationDuration: `${bulb.seconds}s`,
        animationDelay: `${bulb.delay}s`,
      }}
    />
  ));
}

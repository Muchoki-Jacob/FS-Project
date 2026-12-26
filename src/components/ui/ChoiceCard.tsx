// A simple card to press, just a name (on request, 2026-12-21: no pictures, no icons): the night's own navy with a
// low orange glow, slightly raised so it reads as a button; the chosen one is orange.

type ChoiceCardProps = {
  name: string;
  chosen: boolean;
  onChoose: () => void;
};

export function ChoiceCard({ name, chosen, onChoose }: ChoiceCardProps) {
  return (
    <button
      type="button"
      aria-pressed={chosen}
      onClick={onChoose}
      className="h-(--choice-height) w-full cursor-pointer whitespace-nowrap rounded-xl portrait:whitespace-normal portrait:px-1 portrait:leading-tight border border-accent/45 bg-(image:--choice-card) px-1.5 pt-0.5 font-display tracking-wide text-(length:--choice-size) text-cream shadow-(--choice-raised) transition duration-300 hover:-translate-y-1 hover:brightness-120 active:translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream aria-pressed:border-cream/60 aria-pressed:bg-(image:--choice-card-chosen) aria-pressed:text-ink aria-pressed:shadow-(--choice-raised-chosen) motion-reduce:transition-none"
    >
      {name}
    </button>
  );
}

// TEMPORARY debug readout of the live scroll progress (0 to 1). Remove once scroll is verified.

const DECIMAL_PLACES = 3;

type ProgressReadoutProps = {
  progress: number;
};

export function ProgressReadout({ progress }: ProgressReadoutProps) {
  return (
    <output className="fixed bottom-4 right-4 z-10 rounded bg-ink/70 px-3 py-1 font-mono text-sm text-cream">
      {progress.toFixed(DECIMAL_PLACES)}
    </output>
  );
}

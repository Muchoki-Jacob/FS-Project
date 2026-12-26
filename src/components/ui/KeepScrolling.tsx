// "Keep scrolling" with a down arrow that dips gently: says there is more below, and takes the visitor there when pressed.

type KeepScrollingProps = {
  label: string;
  onPress: () => void;
};

export function KeepScrolling({ label, onPress }: KeepScrollingProps) {
  return (
    <button
      type="button"
      onClick={onPress}
      className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 font-label text-sm text-cream text-shadow-lift transition-colors duration-300 hover:text-accent focus-visible:outline-2 focus-visible:outline-cream"
    >
      <span aria-hidden="true" className="text-lg leading-none motion-safe:animate-arrow-dip">
        &darr;
      </span>
      {label}
    </button>
  );
}

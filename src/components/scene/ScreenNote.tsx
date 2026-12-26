// A short note on a sunset card on the big screen, for a choice whose video has not arrived yet.
export function ScreenNote({ note }: { note: string }) {
  return (
    <div className="grid size-full animate-screen-change place-items-center bg-night bg-(image:--screen-card)">
      <p className="text-center font-display text-[9cqw] tracking-wide text-cream">{note}</p>
    </div>
  );
}

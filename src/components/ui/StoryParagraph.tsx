// A short story as one flowing paragraph to read easily, its key phrases in sunset orange: it reads as a sentence
// spoken to the visitor, and the orange phrases alone tell the story to someone who only glances.
type StoryParagraphProps = {
  /** The paragraph in order, split only where a phrase is highlighted. */
  parts: readonly { readonly text: string; readonly gold?: boolean }[];
};

export function StoryParagraph({ parts }: StoryParagraphProps) {
  return (
    <p className="text-pretty font-body text-base leading-relaxed text-cream sm:text-lg lg:text-(length:--hero-story-size)">
      {parts.map((part) => (
        <span key={part.text} className={part.gold ? "font-semibold text-accent" : undefined}>
          {part.text}
        </span>
      ))}
    </p>
  );
}

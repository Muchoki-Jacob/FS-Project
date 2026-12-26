// An invitation in reading order: the question first, then the action that answers it, in one small dusky glass strip
// with a fine orange edge that hugs its words at the left, so it stays readable over a photo full of lights.
import { ActionLink } from "./ActionLink";

type InviteCardProps = {
  question: string;
  actionLabel: string;
  href: string;
};

export function InviteCard({ question, actionLabel, href }: InviteCardProps) {
  return (
    <div className="flex w-fit items-center gap-3 rounded-xl border border-accent/35 bg-(--invite-glass) py-1.5 pl-3 pr-1.5 backdrop-blur-md sm:gap-5 sm:rounded-2xl sm:py-2.5 sm:pl-5 sm:pr-2.5">
      <p className="max-w-34 font-body text-sm font-medium leading-tight text-cream sm:max-w-44 sm:text-base sm:leading-tight">{question}</p>
      <span className="shrink-0">
        <ActionLink label={actionLabel} href={href} surface="glow" />
      </span>
    </div>
  );
}

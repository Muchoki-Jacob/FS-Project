// A low-key on-page action button (not a link), such as Skip.
import { QUIET_BUTTON_CLASS } from "./buttonStyles";

type QuietButtonProps = {
  label: string;
  onClick: () => void;
};

export function QuietButton({ label, onClick }: QuietButtonProps) {
  return (
    <button type="button" onClick={onClick} className={QUIET_BUTTON_CLASS}>
      {label}
    </button>
  );
}

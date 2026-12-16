// The main next step on a scene (a button, not a link), such as Continue.
import { ACTION_BUTTON_CLASS } from "./buttonStyles";

type ActionButtonProps = {
  label: string;
  onClick: () => void;
};

export function ActionButton({ label, onClick }: ActionButtonProps) {
  return (
    <button type="button" onClick={onClick} className={ACTION_BUTTON_CLASS}>
      {label}
    </button>
  );
}

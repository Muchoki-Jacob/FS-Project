// The header's way to a ticket: a small button, always beside the sound switch, that takes the visitor there.
import { RESERVE_BUTTON_CLASS } from "./buttonStyles";

type ReserveButtonProps = {
  label: string;
  visible: boolean;
  onPress: () => void;
};

export function ReserveButton({ label, visible, onPress }: ReserveButtonProps) {
  return (
    <div className={`transition-opacity duration-700 ${visible ? "" : "pointer-events-none opacity-0"}`} inert={!visible}>
      <button type="button" onClick={onPress} className={RESERVE_BUTTON_CLASS}>
        {label}
      </button>
    </div>
  );
}

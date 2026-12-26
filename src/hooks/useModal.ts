// Opens and closes a <dialog> as a modal: the browser keeps the focus inside, closes it on Escape and gives the focus
// back afterwards. The page behind holds still meanwhile (styles/globals.css).
import { useEffect, type RefObject } from "react";

export function useModal(dialogRef: RefObject<HTMLDialogElement | null>, open: boolean): void {
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open === open) return;
    if (open) dialog.showModal();
    else dialog.close();
  }, [dialogRef, open]);
}

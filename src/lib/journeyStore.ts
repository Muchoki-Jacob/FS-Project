// Shared journey state that more than one chapter needs: has the visitor opened the gate yet?

type Listener = () => void;

const listeners = new Set<Listener>();
let gateOpen = false;

export function markGateOpen(): void {
  if (gateOpen) return;
  gateOpen = true;
  listeners.forEach((listener) => listener());
}

export function subscribeToJourney(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function isGateOpen(): boolean {
  return gateOpen;
}

// Every visit starts at the closed gate.
export function isGateOpenOnServer(): boolean {
  return false;
}

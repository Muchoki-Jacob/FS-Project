// React hook that says whether the visitor is on a phone and whether it needs the lighter 3D mode.
import { useSyncExternalStore } from "react";
import { readDeviceProfile, SERVER_DEVICE_PROFILE, type DeviceProfile } from "@/lib/device";

// The profile never changes during a visit, so there is nothing to subscribe to.
function subscribe(): () => void {
  return () => {};
}

function getServerSnapshot(): DeviceProfile {
  return SERVER_DEVICE_PROFILE;
}

export function useDeviceProfile(): DeviceProfile {
  return useSyncExternalStore(subscribe, readDeviceProfile, getServerSnapshot);
}

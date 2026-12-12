// Reads what kind of device the visitor is on, so the 3D world can draw less on phones and weak hardware.

const PHONE_QUERY = "(max-width: 640px) and (pointer: coarse)";
// Phones at or under these limits get the lighter mode.
const LOW_POWER_CORES = 4;
const LOW_POWER_MEMORY_GB = 4;

export type DeviceProfile = {
  readonly phone: boolean;
  /** A weak phone: draw the lighter version of the 3D world. */
  readonly lowPower: boolean;
};

type NavigatorWithMemory = Navigator & { deviceMemory?: number };

let cachedProfile: DeviceProfile | null = null;

/** Measured once per visit: the hardware does not change while the page is open. */
export function readDeviceProfile(): DeviceProfile {
  if (cachedProfile) return cachedProfile;
  const { hardwareConcurrency, deviceMemory } = navigator as NavigatorWithMemory;
  const phone = window.matchMedia(PHONE_QUERY).matches;
  const fewCores = hardwareConcurrency > 0 && hardwareConcurrency <= LOW_POWER_CORES;
  const littleMemory = deviceMemory !== undefined && deviceMemory <= LOW_POWER_MEMORY_GB;
  cachedProfile = { phone, lowPower: phone && (fewCores || littleMemory) };
  return cachedProfile;
}

export const SERVER_DEVICE_PROFILE: DeviceProfile = { phone: false, lowPower: false };

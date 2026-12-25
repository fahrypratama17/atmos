export const DEVICE_LOCATION_ID = -1;

export const MAP_LOCATION_ID = -2;

export function isNamedCity(id: number): boolean {
  return Number.isSafeInteger(id) && id > 0;
}

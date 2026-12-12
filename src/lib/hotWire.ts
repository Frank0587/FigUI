const SPINDLE_S_PER_VOLT = 100

export function hotWireVoltsToSpindleS(volts: number): number {
  return Math.round(volts * SPINDLE_S_PER_VOLT)
}

export function spindleSToHotWireVolts(spindleS: number): number {
  return spindleS / SPINDLE_S_PER_VOLT
}

export function spindleSToHotWireCommandVolts(spindleS: number, spindleOverride: number): number | null {
  if (spindleOverride <= 0) return null
  // The controller status already includes the override; reverse it to recover the command value.
  return spindleSToHotWireVolts(spindleS * 100 / spindleOverride)
}

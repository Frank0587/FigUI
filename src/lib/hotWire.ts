const SPINDLE_S_PER_AMPERE = 1000

export function hotWireAmpsToSpindleS(amps: number): number {
  return Math.round(amps * SPINDLE_S_PER_AMPERE)
}

export function spindleSToHotWireAmps(spindleS: number): number {
  return spindleS / SPINDLE_S_PER_AMPERE
}

export function spindleSToHotWireCommandAmps(spindleS: number, spindleOverride: number): number | null {
  if (spindleOverride <= 0) return null
  // The controller status already includes the override; reverse it to recover the command value.
  return spindleSToHotWireAmps(spindleS * 100 / spindleOverride)
}

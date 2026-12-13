const SPINDLE_S_PER_AMPERE = 1000
export const DEFAULT_HOT_WIRE_MAX_CURRENT_AMPS = 15

export function hotWireAmpsToSpindleS(amps: number, maxCurrentAmps: number): number {
  if (!Number.isFinite(amps) || !Number.isFinite(maxCurrentAmps) || maxCurrentAmps <= 0) return 0
  return Math.round(Math.max(0, Math.min(amps, maxCurrentAmps)) * SPINDLE_S_PER_AMPERE)
}

export function spindleSToHotWireAmps(spindleS: number, maxCurrentAmps: number): number {
  if (!Number.isFinite(spindleS) || !Number.isFinite(maxCurrentAmps) || maxCurrentAmps <= 0) return 0
  return Math.max(0, Math.min(spindleS, maxCurrentAmps * SPINDLE_S_PER_AMPERE)) / SPINDLE_S_PER_AMPERE
}

export function spindleSToHotWireCommandAmps(spindleS: number, spindleOverride: number, maxCurrentAmps: number): number | null {
  if (spindleOverride <= 0) return null
  // The controller status already includes the override; reverse it to recover the command value.
  return spindleSToHotWireAmps(spindleS * 100 / spindleOverride, maxCurrentAmps)
}

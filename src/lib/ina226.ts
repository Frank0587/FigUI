export interface Ina226Measurement {
  current: number
  voltage: number
  outputVoltage?: number
  effectiveCurrent?: number
}

export type Ina226Response =
  | { available: true; measurement: Ina226Measurement }
  | { available: false }

export function parseIna226Response(response: string): Ina226Response {
  const match = response.match(/\[MSG:HotWire:\s*([+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+))\s*V\s*in\s*\|\s*([+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+))\s*V\s*out\s*\|\s*([+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+))\s*A\s*avg\s*\|\s*([+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+))\s*A\s*eff\s*\]/i);
  if (match) {
    const voltage = Number(match[1].replace(',', '.'));
    const outputVoltage = match[2] === undefined ? null : Number(match[2].replace(',', '.'));
    const current = Number(match[3].replace(',', '.'));
    const effectiveCurrent = match[4] === undefined ? null : Number(match[4].replace(',', '.'));
    if (Number.isFinite(current) && (effectiveCurrent !== null && Number.isFinite(effectiveCurrent)) &&
        Number.isFinite(voltage) && (outputVoltage !== null && Number.isFinite(outputVoltage))
    ) {
      return {
        available: true,
        measurement: {
          voltage,
          ...(outputVoltage == null ? {} : { outputVoltage }),
          current,
          ...(effectiveCurrent == null ? {} : { effectiveCurrent }),
        },
      }
    }
    throw new Error('Invalid INA226 measurement')
  }
  if (/INA226:\s*unavailable/i.test(response)) return { available: false }
  throw new Error('Unexpected response from $INA226')
}

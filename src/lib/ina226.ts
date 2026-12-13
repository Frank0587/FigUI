export interface Ina226Measurement {
  current: number
  voltage: number
  outputVoltage?: number
}

export type Ina226Response =
  | { available: true; measurement: Ina226Measurement }
  | { available: false }

export function parseIna226Response(response: string): Ina226Response {
  const match = response.match(
    /\[MSG:HotWire:\s*([+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+))\s*A\s*\|\s*([+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+))\s*V(?:\s*\|\s*([+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+))\s*V\s*out)?\]/i,
  )
  if (match) {
    const current = Number(match[1].replace(',', '.'))
    const voltage = Number(match[2].replace(',', '.'))
    const outputVoltage = match[3] == null ? undefined : Number(match[3].replace(',', '.'))
    if (Number.isFinite(current) && Number.isFinite(voltage) && (outputVoltage == null || Number.isFinite(outputVoltage))) {
      return {
        available: true,
        measurement: outputVoltage == null
          ? { current, voltage }
          : { current, voltage, outputVoltage },
      }
    }
    throw new Error('Invalid INA226 measurement')
  }
  if (/INA226:\s*unavailable/i.test(response)) return { available: false }
  throw new Error('Unexpected response from $INA226')
}

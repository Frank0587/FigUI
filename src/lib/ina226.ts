export interface Ina226Measurement {
  current: number
  voltage: number
}

export type Ina226Response =
  | { available: true; measurement: Ina226Measurement }
  | { available: false }

export function parseIna226Response(response: string): Ina226Response {
  const match = response.match(
    /\[MSG:HotWire:\s*([+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+))\s*A\s*\|\s*([+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+))\s*V\]/i,
  )
  if (match) {
    const current = Number(match[1].replace(',', '.'))
    const voltage = Number(match[2].replace(',', '.'))
    if (Number.isFinite(current) && Number.isFinite(voltage)) {
      return { available: true, measurement: { current, voltage } }
    }
    throw new Error('Invalid INA226 measurement')
  }
  if (/INA226:\s*unavailable/i.test(response)) return { available: false }
  throw new Error('Unexpected response from $INA226')
}

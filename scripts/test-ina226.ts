import assert from 'node:assert/strict'
import { parseIna226Response } from '../src/lib/ina226'

assert.deepEqual(
  parseIna226Response('[MSG:HotWire: 1.23 A | 24.56 V]'),
  { available: true, measurement: { current: 1.23, voltage: 24.56 } },
)
assert.deepEqual(
  parseIna226Response('[MSG:HotWire: 1.23 A | 24.56 V | 12.28 V out]'),
  { available: true, measurement: { current: 1.23, voltage: 24.56, outputVoltage: 12.28 } },
)
assert.deepEqual(
  parseIna226Response('[MSG:HotWire: 1.23 A | 24.56 V | 12.28 V out | I_eff: 0,85 A]'),
  {
    available: true,
    measurement: { current: 1.23, voltage: 24.56, outputVoltage: 12.28, effectiveCurrent: 0.85 },
  },
)
assert.deepEqual(
  parseIna226Response('[MSG:HotWire: -0,75 A | 24,5 V]'),
  { available: true, measurement: { current: -0.75, voltage: 24.5 } },
)
assert.deepEqual(parseIna226Response('INA226: unavailable'), { available: false })
assert.throws(() => parseIna226Response('error: unknown command'), /Unexpected response/)

import test from 'node:test'
import assert from 'node:assert/strict'
import { validateFill } from '../src/lib/validation.js'

const row = { car: 'A', date: '2026-03-10', odometerKm: 50, liters: 10, pricePerLiter: 2 }
const records = [{ ...row, date: '2026-03-01', odometerKm: 20 },
  { ...row, date: '2026-03-20', odometerKm: 80 }]
const check = changes => validateFill({ ...row, ...changes }, records, '2026-03-30')

test('rejects invalid and future dates', () => {
  for (const date of ['', '2026-02-29', '2026-03-31']) assert.equal(check({ date }), 'date')
})
test('rejects missing and invalid readings', () => {
  for (const patch of [{ odometerKm: '' }, { odometerKm: -1 }, { odometerKm: 0.5 },
    { pricePerLiter: 0 }, { liters: Infinity }, { liters: NaN }]) assert.equal(check(patch), 'values')
})
test('checks duplicates per vehicle', () => {
  assert.equal(check({ odometerKm: 20 }), 'duplicate')
  assert.equal(check({ odometerKm: 20, car: 'B' }), null)
})
test('accepts historical and same-day fills in odometer order', () => {
  assert.equal(check({}), null)
  assert.equal(check({ date: '2026-03-20' }), null)
  assert.equal(check({ odometerKm: 90 }), 'order')
  assert.equal(check({ odometerKm: 10 }), 'order')
})

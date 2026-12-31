import test from 'node:test'
import assert from 'node:assert/strict'
import { summarize, withDistances } from '../src/lib/consumption.js'

const refuel = (odometerKm, liters) => ({ odometerKm, liters, cost: liters * 2 })

test('the first refuel is left out of average consumption', () => {
  const s = summarize([refuel(10000, 50), refuel(10500, 30), refuel(11000, 40)])
  assert.equal(s.totalKm, 1000)
  assert.equal(s.avgConsumption, 7)
  assert.equal(s.totalLiters, 120)
  assert.equal(s.totalCost, 240)
})

test('distances follow the odometer, not the order of entry', () => {
  const rows = withDistances([refuel(11000, 40), refuel(10000, 50), refuel(10500, 30)])
  assert.deepEqual(rows.map(r => r.kmSinceLast), [0, 500, 500])
  assert.equal(rows[1].consumption, 6)
})

test('one refuel or none gives no average', () => {
  assert.equal(summarize([refuel(10000, 50)]).avgConsumption, 0)
  assert.equal(summarize([]).avgConsumption, 0)
})

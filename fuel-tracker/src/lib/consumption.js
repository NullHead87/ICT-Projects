// Consumption uses the full-tank method: the litres of a refuel replace the fuel
// used since the previous refuel. The first refuel has no known distance, so its
// litres count towards cost but not towards average consumption.

export function withDistances(refuels) {
  const sorted = [...refuels].sort((a, b) => a.odometerKm - b.odometerKm)
  return sorted.map((refuel, i) => {
    const kmSinceLast = i > 0 ? refuel.odometerKm - sorted[i - 1].odometerKm : 0
    return {
      ...refuel,
      kmSinceLast,
      consumption: kmSinceLast > 0 ? refuel.liters / (kmSinceLast / 100) : 0
    }
  })
}

export function summarize(refuels) {
  const rows = withDistances(refuels)
  const totalKm = rows.reduce((sum, r) => sum + r.kmSinceLast, 0)
  const litersForDistance = rows.slice(1).reduce((sum, r) => sum + r.liters, 0)
  return {
    totalKm,
    totalLiters: rows.reduce((sum, r) => sum + r.liters, 0),
    totalCost: rows.reduce((sum, r) => sum + r.cost, 0),
    avgConsumption: totalKm > 0 ? litersForDistance / (totalKm / 100) : 0
  }
}

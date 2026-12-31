export function localDate(now = new Date()) {
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 10)
}

export function validateFill(row, records, today = localDate()) {
  const { date, odometerKm, liters, pricePerLiter, car } = row
  const parsed = new Date(date)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(parsed.getTime()) ||
      parsed.toISOString().slice(0, 10) !== date || date > today) return 'date'
  if (!car || !Number.isSafeInteger(odometerKm) || odometerKm < 0 ||
      !(liters > 0 && pricePerLiter > 0 && Number.isFinite(liters * pricePerLiter))) return 'values'

  for (const previous of records) {
    if (previous.car !== car) continue
    if (previous.odometerKm === odometerKm) return 'duplicate'
    if ((previous.date < date && previous.odometerKm > odometerKm) ||
        (previous.date > date && previous.odometerKm < odometerKm)) return 'order'
  }
  return null
}

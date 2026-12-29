import { useSelector } from 'react-redux'

export default function SummaryStats() {
  const refuels = useSelector(state => state.fuel.refuels)
  const selectedCar = useSelector(state => state.fuel.selectedCar)

  const list = refuels.filter(r => r.car === selectedCar)

  if (list.length === 0) {
    return (
      <div className="card">
        <h3 className="card-title">Yhteenveto – {selectedCar}</h3>
        <p className="muted-text">Ei vielä dataa. Lisää ensin tankkauksia.</p>
      </div>
    )
  }

  const sorted = [...list].sort((a, b) => a.odometerKm - b.odometerKm)
  const firstOdo = sorted[0].odometerKm
  const lastOdo = sorted[sorted.length - 1].odometerKm
  const totalKm = lastOdo - firstOdo

  const totalCost = list.reduce((sum, r) => sum + r.cost, 0)
  const totalLiters = list.reduce((sum, r) => sum + r.liters, 0)

  const avgConsumption = totalKm > 0 ? ((totalLiters - sorted[0].liters) / (totalKm / 100)) : 0

  return (
    <div className="card summary-card">
      <h3 className="card-title">Yhteenveto – {selectedCar}</h3>
      <p>Ensimmäinen täysi tankkaus on lähtöpiste. Kulutus lasketaan seuraavista täysistä tankkauksista.</p>
      <div className="summary-grid">
        <div className="summary-item">
          <span className="summary-label">Ajetut kilometrit</span>
          <span className="summary-value">
            {totalKm > 0 ? totalKm.toFixed(0) : '-'} km
          </span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Tankattu yhteensä</span>
          <span className="summary-value">
            {totalLiters.toFixed(1)} L
          </span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Kulutettu rahaa</span>
          <span className="summary-value">
            {totalCost.toFixed(2)} €
          </span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Keskikulutus</span>
          <span className="summary-value">
            {avgConsumption > 0 ? avgConsumption.toFixed(1) : '-'} L/100km
          </span>
        </div>
      </div>
    </div>
  )
}

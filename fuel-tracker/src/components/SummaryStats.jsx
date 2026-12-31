import { t, fuelCar } from '../i18n.js'
import { useSelector } from 'react-redux'
import { summarize } from '../lib/consumption.js'

export default function SummaryStats() {
  const refuels = useSelector(state => state.fuel.refuels)
  const selectedCar = useSelector(state => state.fuel.selectedCar)

  const list = refuels.filter(r => r.car === selectedCar)

  if (list.length === 0) {
    return (
      <div className="card">
        <h3 className="card-title">{t('Yhteenveto – ')}{fuelCar(selectedCar)}</h3>
        <p className="muted-text">{t('Ei vielä dataa. Lisää ensin tankkauksia.')}</p>
      </div>
    )
  }

  const { totalKm, totalLiters, totalCost, avgConsumption } = summarize(list)

  return (
    <div className="card summary-card">
      <h3 className="card-title">{t('Yhteenveto – ')}{fuelCar(selectedCar)}</h3>
      <div className="summary-grid">
        <div className="summary-item">
          <span className="summary-label">{t('Ajetut kilometrit')}</span>
          <span className="summary-value">
            {totalKm > 0 ? totalKm.toFixed(0) : '-'} km
          </span>
        </div>
        <div className="summary-item">
          <span className="summary-label">{t('Tankattu yhteensä')}</span>
          <span className="summary-value">
            {totalLiters.toFixed(1)} L
          </span>
        </div>
        <div className="summary-item">
          <span className="summary-label">{t('Kulutettu rahaa')}</span>
          <span className="summary-value">
            {totalCost.toFixed(2)} €
          </span>
        </div>
        <div className="summary-item">
          <span className="summary-label">{t('Keskikulutus')}</span>
          <span className="summary-value">
            {avgConsumption > 0 ? avgConsumption.toFixed(1) : '-'} L/100km
          </span>
        </div>
      </div>
    </div>
  )
}

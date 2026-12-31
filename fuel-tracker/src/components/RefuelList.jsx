import { t, fuelCar } from '../i18n.js'
import { useDispatch, useSelector } from 'react-redux'
import { withDistances } from '../lib/consumption.js'
import { removeRefuel } from '../features/fuel/fuelSlice.js'

export default function RefuelList() {
  const dispatch = useDispatch()
  const refuels = useSelector(state => state.fuel.refuels)
  const selectedCar = useSelector(state => state.fuel.selectedCar)

  const list = withDistances(refuels.filter(r => r.car === selectedCar))

  if (list.length === 0) {
    return (
      <div className="card">
        <h3 className="card-title">{t('Tankkaukset')}</h3>
        <p className="muted-text">{t('Ei tankkauksia valitulle autolle.')}</p>
      </div>
    )
  }

  return (
    <div className="card">
      <h3 className="card-title">{t('Tankkaukset – ')}{fuelCar(selectedCar)}</h3>
      <div className="table-wrapper">
        <table className="refuel-table">
          <thead>
            <tr>
              <th>{t('Pvm')}</th>
              <th>{t('Mittari (km)')}</th>
              <th>{t('Ajo (km)')}</th>
              <th>{t('Litrat')}</th>
              <th>€/L</th>
              <th>{t('Kustannus €')}</th>
              <th>L/100km</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {list.map(ref => (
              <tr key={ref.id}>
                <td>{ref.date}</td>
                <td>{ref.odometerKm.toFixed(0)}</td>
                <td>{ref.kmSinceLast > 0 ? ref.kmSinceLast.toFixed(0) : '-'}</td>
                <td>{ref.liters.toFixed(2)}</td>
                <td>{ref.pricePerLiter.toFixed(3)}</td>
                <td>{ref.cost.toFixed(2)}</td>
                <td>{ref.kmSinceLast > 0 ? ref.consumption.toFixed(1) : '-'}</td>
                <td>
                  <button
                    className="btn btn-danger btn-small"
                    onClick={() => dispatch(removeRefuel(ref.id))}
                  >
                    {t('Poista')}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

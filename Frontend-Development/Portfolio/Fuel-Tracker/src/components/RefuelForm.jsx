import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addCar, addRefuel, setSelectedCar } from '../features/fuel/fuelSlice.js'

export default function RefuelForm() {
  const dispatch = useDispatch()
  const cars = useSelector(state => state.fuel.cars)
  const selectedCar = useSelector(state => state.fuel.selectedCar)
  const refuels = useSelector(state => state.fuel.refuels)

  const today = new Date().toISOString().slice(0, 10)

  const [error, setError] = useState('')
  const [date, setDate] = useState(today)
  const [odometer, setOdometer] = useState('')
  const [liters, setLiters] = useState('')
  const [pricePerLiter, setPricePerLiter] = useState('')
  const [newCarName, setNewCarName] = useState('')

  const handleAddCar = () => {
    const trimmed = newCarName.trim()
    if (!trimmed) return
    setError('')
    dispatch(addCar(trimmed))
    dispatch(setSelectedCar(trimmed))
    setNewCarName('')
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (!selectedCar) return
    const odometerNumber = parseFloat(odometer)
    const litersNumber = parseFloat(liters)
    const priceNumber = parseFloat(pricePerLiter)
    if (!date || !Number.isFinite(odometerNumber) || !(litersNumber > 0) || !(priceNumber > 0)) {
      setError('Täytä päivämäärä ja mittarilukema. Litrojen ja hinnan pitää olla positiivisia.')
      return
    }
    const existingForCar = refuels.filter(r => r.car === selectedCar)
    let lastOdometer = 0
    if (existingForCar.length > 0) {
      const sorted = [...existingForCar].sort((a, b) => a.odometerKm - b.odometerKm)
      lastOdometer = sorted[sorted.length - 1].odometerKm
    }
    if (existingForCar.length && odometerNumber <= lastOdometer) {
      setError('Mittarilukeman on oltava suurempi kuin edellinen lukema (' + lastOdometer + ' km).')
      return
    }
    setError('')
    const kmSinceLast = existingForCar.length ? odometerNumber - lastOdometer : 0
    const cost = litersNumber * priceNumber
    const consumption = kmSinceLast > 0 ? (litersNumber / (kmSinceLast / 100)) : 0
    dispatch(
      addRefuel({
        date,
        car: selectedCar,
        odometerKm: odometerNumber,
        kmSinceLast,
        liters: litersNumber,
        pricePerLiter: priceNumber,
        cost,
        consumption
      })
    )
    setDate(today)
    setOdometer('')
    setLiters('')
    setPricePerLiter('')
  }

  return (
    <div className="card">
      <h3 className="card-title">Uusi tankkaus</h3>

      <div className="car-row">
        <label className="field-label">
          Valitse auto
          <select
            value={selectedCar || ''}
            onChange={e => { setError(''); dispatch(setSelectedCar(e.target.value)) }}
            className="text-input"
          >
            {cars.map(car => (
              <option key={car} value={car}>
                {car}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="car-row">
        <label className="field-label">
          Lisää uusi auto
          <div className="inline-row">
            <input
              type="text"
              value={newCarName}
              onChange={e => setNewCarName(e.target.value)}
              className="text-input"
              placeholder="Esim. BMW X3"
            />
            <button type="button" onClick={handleAddCar} className="btn btn-secondary">
              Lisää
            </button>
          </div>
        </label>
      </div>

      <form onSubmit={handleSubmit} className="refuel-form">
        <label className="field-label">
          Päivämäärä
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            className="text-input"
          />
        </label>
        <label className="field-label">
          Mittarilukema (km)
          <input
            type="number"
            value={odometer}
            onChange={e => setOdometer(e.target.value)}
            className="text-input"
            min="0"
          />
        </label>
        <label className="field-label">
          Litrat (L)
          <input
            type="number"
            value={liters}
            onChange={e => setLiters(e.target.value)}
            className="text-input"
            min="0"
            step="0.01"
          />
        </label>
        <label className="field-label">
          Hinta per litra (€)
          <input
            type="number"
            value={pricePerLiter}
            onChange={e => setPricePerLiter(e.target.value)}
            className="text-input"
            min="0"
            step="0.001"
          />
        </label>
        <p aria-live="polite">{error && <span role="alert">{error}</span>}</p>
        <button type="submit" className="btn btn-primary full-width">
          Tallenna tankkaus
        </button>
      </form>
    </div>
  )
}

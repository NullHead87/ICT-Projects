import { t, fuelCar } from '../i18n.js'
import { localDate, validateFill } from '../lib/validation.js'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addCar, addRefuel, setSelectedCar } from '../features/fuel/fuelSlice.js'

export default function RefuelForm() {
  const dispatch = useDispatch()
  const cars = useSelector(state => state.fuel.cars)
  const selectedCar = useSelector(state => state.fuel.selectedCar)

  const refuels = useSelector(state => state.fuel.refuels)
  const [error, setError] = useState('')
  const today = localDate()

  const [date, setDate] = useState(today)
  const [odometer, setOdometer] = useState('')
  const [liters, setLiters] = useState('')
  const [pricePerLiter, setPricePerLiter] = useState('')
  const [newCarName, setNewCarName] = useState('')

  const handleAddCar = () => {
    const trimmed = newCarName.trim()
    if (!trimmed) return
    dispatch(addCar(trimmed))
    dispatch(setSelectedCar(trimmed))
    setNewCarName('')
    setError('')
  }

  const handleSubmit = e => {
    e.preventDefault()
    const row = {
      car: selectedCar,
      date,
      odometerKm: odometer === '' ? NaN : Number(odometer),
      liters: Number(liters),
      pricePerLiter: Number(pricePerLiter)
    }
    const issue = validateFill(row, refuels)
    if (issue) {
      setError({
        date: 'Tarkista päivämäärä. Se ei voi olla tulevaisuudessa.',
        values: 'Tarkista mittarilukema, litrat ja hinta.',
        duplicate: 'Tällä autolla on jo sama mittarilukema.',
        order: 'Mittarilukema ei sovi valittuun päivämäärään.'
      }[issue])
      return
    }
    setError('')
    dispatch(addRefuel({ ...row, cost: row.liters * row.pricePerLiter }))
    setDate(today)
    setOdometer('')
    setLiters('')
    setPricePerLiter('')
  }

  return (
    <div className="card">
      <h3 className="card-title">{t('Uusi tankkaus')}</h3>

      <div className="car-row">
        <label className="field-label">
          {t('Valitse auto')}
          <select
            value={selectedCar || ''}
            onChange={e => { setError(''); dispatch(setSelectedCar(e.target.value)) }}
            className="text-input"
          >
            {cars.map(car => (
              <option key={car} value={car}>
                {fuelCar(car)}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="car-row">
        <label className="field-label">
          {t('Lisää uusi auto')}
          <div className="inline-row">
            <input
              type="text"
              value={newCarName}
              onChange={e => setNewCarName(e.target.value)}
              className="text-input"
              placeholder={t('Esim. BMW X3')}
            />
            <button type="button" onClick={handleAddCar} className="btn btn-secondary">
              {t('Lisää')}
            </button>
          </div>
        </label>
      </div>

      <p className="hint-text">{t('Täytä tankki joka kerta, jotta kulutus lasketaan oikein.')}</p>
      {error && <p role="alert" className="error-text">{t(error)}</p>}
      <form onChange={() => setError('')} onSubmit={handleSubmit} className="refuel-form">
        <label className="field-label">
          {t('Päivämäärä')}
          <input
            type="date" required max={today}
            value={date}
            onChange={e => setDate(e.target.value)}
            className="text-input"
          />
        </label>
        <label className="field-label">
          {t('Mittarilukema (km)')}
          <input
            type="number" required
            value={odometer}
            onChange={e => setOdometer(e.target.value)}
            className="text-input"
            min="0"
          />
        </label>
        <label className="field-label">
          {t('Litrat (L)')}
          <input
            type="number" required
            value={liters}
            onChange={e => setLiters(e.target.value)}
            className="text-input"
            min="0"
            step="0.01"
          />
        </label>
        <label className="field-label">
          {t('Hinta per litra (€)')}
          <input
            type="number" required
            value={pricePerLiter}
            onChange={e => setPricePerLiter(e.target.value)}
            className="text-input"
            min="0"
            step="0.001"
          />
        </label>
        <button type="submit" className="btn btn-primary full-width">
          {t('Tallenna tankkaus')}
        </button>
      </form>
    </div>
  )
}

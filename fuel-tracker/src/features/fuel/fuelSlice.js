import { createSlice, nanoid } from '@reduxjs/toolkit'

// Example data so that the demo is not empty on the first visit
const example = (id, date, odometerKm, liters, pricePerLiter) => ({
  id, date, car: 'Esimerkkiauto', odometerKm, liters, pricePerLiter, cost: liters * pricePerLiter
})

const initialState = {
  cars: ['Esimerkkiauto'],
  selectedCar: 'Esimerkkiauto',
  refuels: [
    example('example-1', '2026-09-04', 84200, 48.1, 1.829),
    example('example-2', '2026-09-21', 84905, 45.3, 1.789),
    example('example-3', '2026-10-09', 85580, 44.6, 1.849),
    example('example-4', '2026-10-30', 86240, 46.2, 1.809)
  ]
}

const fuelSlice = createSlice({
  name: 'fuel',
  initialState,
  reducers: {
    addCar(state, action) {
      const name = action.payload.trim()
      if (!name) return
      if (!state.cars.includes(name)) {
        state.cars.push(name)
      }
      if (!state.selectedCar) {
        state.selectedCar = name
      }
    },
    setSelectedCar(state, action) {
      state.selectedCar = action.payload
    },
    addRefuel: {
      reducer(state, action) {
        state.refuels.push(action.payload)
      },
      prepare(data) {
        return {
          payload: {
            ...data,
            id: nanoid()
          }
        }
      }
    },
    removeRefuel(state, action) {
      state.refuels = state.refuels.filter(r => r.id !== action.payload)
    }
  }
})

export const { addCar, setSelectedCar, addRefuel, removeRefuel } = fuelSlice.actions
export default fuelSlice.reducer

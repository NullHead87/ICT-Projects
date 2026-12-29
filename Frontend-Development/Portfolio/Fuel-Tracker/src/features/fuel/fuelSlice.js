import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  cars: ['Auto 1'],
  selectedCar: 'Auto 1',
  refuels: []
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
      const removed = state.refuels.find(r => r.id === action.payload)
      if (!removed) return
      state.refuels = state.refuels.filter(r => r.id !== action.payload)
      const rows = state.refuels.filter(r => r.car === removed.car)
        .sort((a, b) => a.odometerKm - b.odometerKm)
      rows.forEach((row, i) => {
        row.kmSinceLast = i ? row.odometerKm - rows[i - 1].odometerKm : 0
        row.consumption = row.kmSinceLast > 0 ? 100 * row.liters / row.kmSinceLast : 0
      })
    }
  }
})

export const { addCar, setSelectedCar, addRefuel, removeRefuel } = fuelSlice.actions
export default fuelSlice.reducer

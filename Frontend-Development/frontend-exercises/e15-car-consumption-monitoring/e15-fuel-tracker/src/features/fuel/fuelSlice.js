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
      state.refuels = state.refuels.filter(r => r.id !== action.payload)
    }
  }
})

export const { addCar, setSelectedCar, addRefuel, removeRefuel } = fuelSlice.actions
export default fuelSlice.reducer

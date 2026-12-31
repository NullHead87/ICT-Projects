import { configureStore } from '@reduxjs/toolkit'
import authReducer from './features/auth/authSlice.js'
import fuelReducer from './features/fuel/fuelSlice.js'

const STORAGE_KEY = 'fuelAppState'

const loadState = () => {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY)
    if (!serialized) return undefined
    return JSON.parse(serialized)
  } catch {
    return undefined
  }
}

const saveState = state => {
  try {
    const serialized = JSON.stringify(state)
    localStorage.setItem(STORAGE_KEY, serialized)
  } catch {
    // Storage may be full or blocked; the app still works without saving
  }
}

const preloadedState = loadState()

const store = configureStore({
  reducer: {
    auth: authReducer,
    fuel: fuelReducer
  },
  preloadedState
})

store.subscribe(() => {
  saveState(store.getState())
})

export default store

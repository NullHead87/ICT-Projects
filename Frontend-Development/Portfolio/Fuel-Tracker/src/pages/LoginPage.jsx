import { useDispatch, useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import { login } from '../features/auth/authSlice.js'

export default function LoginPage() {
  const dispatch = useDispatch()
  const active = useSelector(state => state.auth.isAuthenticated)
  if (active) return <Navigate to="/summary" replace />
  return <section className="page-section auth-section">
    <h2 className="page-title">Fuel Tracker</h2>
    <div className="card auth-card">
      <p>Esittelytila tallentaa tiedot vain tähän selaimeen. Käytä esimerkkitietoja.</p>
      <button className="btn btn-primary" onClick={() => dispatch(login())}>Avaa demo</button>
    </div>
  </section>
}

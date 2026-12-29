import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, Navigate } from 'react-router-dom'
import { login } from '../features/auth/authSlice.js'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  if (isAuthenticated) {
    return <Navigate to="/summary" replace />
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (username === 'demo' && password === 'demo123') {
      dispatch(login())
      setError('')
      navigate('/summary')
    } else {
      setError('Virheellinen käyttäjätunnus tai salasana. Käytä demo / demo123.')
    }
  }

  return (
    <section className="page-section auth-section">
      <h2 className="page-title">Kirjautuminen</h2>
      <div className="card auth-card">
        <form onSubmit={handleSubmit} className="auth-form">
          <label className="field-label">
            Käyttäjätunnus
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              className="text-input"
              placeholder="demo"
            />
          </label>
          <label className="field-label">
            Salasana
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="text-input"
              placeholder="demo123"
            />
          </label>
          {error && <p className="error-text">{error}</p>}
          <button type="submit" className="btn btn-primary">
            Kirjaudu sisään
          </button>
          <p className="hint-text">Demo-tunnus: demo / demo123</p>
        </form>
      </div>
    </section>
  )
}

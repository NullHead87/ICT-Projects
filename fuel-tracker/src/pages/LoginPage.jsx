import { t } from '../i18n.js'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, Navigate } from 'react-router-dom'
import { login } from '../features/auth/authSlice.js'

export default function LoginPage() {
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  if (isAuthenticated) {
    return <Navigate to="/summary" replace />
  }

  // Not authentication: the button only opens the demo
  const startDemo = () => {
    dispatch(login())
    navigate('/summary')
  }

  return (
    <section className="page-section auth-section">
      <h2 className="page-title">{t('Tankkauspäiväkirja')}</h2>
      <div className="card auth-card">
        <p>{t('Lisää tankkauksia, niin näet auton kulutuksen, kustannukset ja kulutuskuvaajan.')}</p>
        <button type="button" className="btn btn-primary" onClick={startDemo}>
          {t('Kokeile demoa')}
        </button>
        <p className="hint-text">{t('Tunnuksia ei tarvita. Tiedot tallentuvat vain omaan selaimeesi.')}</p>
      </div>
    </section>
  )
}

import { t, lang } from '../i18n.js'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../features/auth/authSlice.js'

export default function Layout({ children }) {
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="site-header-inner">
          <a className="portfolio-link" href={`https://kjankala.fi/?lang=${lang}#more`}>{t('Takaisin portfolioon')}</a>
          <h1 className="site-title">Fuel Tracker</h1>
          <p className="site-subtitle">{t('Seuraa autojesi kulutusta ja kustannuksia')}</p>
          <nav className="site-nav">
            {isAuthenticated && (
              <>
                <Link
                  to="/summary"
                  className={
                    location.pathname === '/summary' ? 'nav-link nav-link-active' : 'nav-link'
                  }
                >
                  {t('Yhteenveto')}
                </Link>
                <Link
                  to="/refuels"
                  className={
                    location.pathname === '/refuels' ? 'nav-link nav-link-active' : 'nav-link'
                  }
                >
                  {t('Lisää tankkaus')}
                </Link>
              </>
            )}
            {!isAuthenticated && (
              <Link
                to="/login"
                className={
                  location.pathname === '/login' ? 'nav-link nav-link-active' : 'nav-link'
                }
              >
                {t('Aloitus')}
              </Link>
            )}
            {isAuthenticated && (
              <button className="nav-button" onClick={handleLogout}>
                {t('Lopeta demo')}
              </button>
            )}
          </nav>
        </div>
      </header>
      <main className="site-main">{children}</main>
      <footer className="site-footer">
        <p>Fuel Tracker · React, Redux, Router, Recharts</p>
      </footer>
    </div>
  )
}

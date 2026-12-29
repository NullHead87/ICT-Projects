import { useSelector } from 'react-redux'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import LoginPage from './pages/LoginPage.jsx'
import AddRefuelPage from './pages/AddRefuelPage.jsx'
import SummaryPage from './pages/SummaryPage.jsx'

export default function App() {
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated)

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/summary" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/refuels"
          element={
            isAuthenticated ? <AddRefuelPage /> : <Navigate to="/login" replace />
          }
        />
        <Route
          path="/summary"
          element={
            isAuthenticated ? <SummaryPage /> : <Navigate to="/login" replace />
          }
        />
        <Route path="*" element={<Navigate to="/summary" replace />} />
      </Routes>
    </Layout>
  )
}

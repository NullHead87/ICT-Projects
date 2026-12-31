import { t } from '../i18n.js'
import SummaryStats from '../components/SummaryStats.jsx'
import ConsumptionChart from '../components/ConsumptionChart.jsx'
import RefuelList from '../components/RefuelList.jsx'

export default function SummaryPage() {
  return (
    <section className="page-section">
      <h2 className="page-title">{t('Yhteenveto')}</h2>
      <SummaryStats />
      <div className="chart-card">
        <h3 className="card-title">{t('Kulutus L/100km ajan suhteen')}</h3>
        <ConsumptionChart />
      </div>
      <div className="list-card">
        <h3 className="card-title">{t('Tankkaustapahtumat')}</h3>
        <RefuelList />
      </div>
    </section>
  )
}

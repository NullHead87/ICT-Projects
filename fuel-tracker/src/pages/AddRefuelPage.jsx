import { t } from '../i18n.js'
import RefuelForm from '../components/RefuelForm.jsx'
import RefuelList from '../components/RefuelList.jsx'

export default function AddRefuelPage() {
  return (
    <section className="page-section">
      <h2 className="page-title">{t('Lisää tankkaus')}</h2>
      <div className="grid-two">
        <RefuelForm />
        <RefuelList />
      </div>
    </section>
  )
}

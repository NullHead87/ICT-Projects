import { t } from '../i18n.js'
import { useSelector } from 'react-redux'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts'
import { withDistances } from '../lib/consumption.js'

export default function ConsumptionChart() {
  const refuels = useSelector(state => state.fuel.refuels)
  const selectedCar = useSelector(state => state.fuel.selectedCar)

  const list = withDistances(refuels.filter(r => r.car === selectedCar))
    .filter(r => r.kmSinceLast > 0)
    .map(r => ({
      date: r.date,
      consumption: Number(r.consumption.toFixed(2))
    }))

  if (list.length === 0) {
    return <p className="muted-text">{t('Ei vielä riittävästi dataa käyrää varten.')}</p>
  }

  return (
    <div className="chart-wrapper">
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={list}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
          <XAxis dataKey="date" />
          <YAxis
            label={{ value: 'L/100km', angle: -90, position: 'insideLeft' }}
            domain={['auto', 'auto']}
          />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="consumption" name={t('Kulutus')}
            stroke="#61dafb"
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

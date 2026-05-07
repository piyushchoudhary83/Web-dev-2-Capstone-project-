import { useMemo } from 'react'
import {
  BarChart, Bar, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer,
  AreaChart, Area, CartesianGrid,
} from 'recharts'
import { POLLUTANTS } from '../../utils/constants'
import { useTheme } from '../../context/ThemeContext'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800 rounded-xl px-4 py-3 shadow-lg">
      <p className="text-xs text-gray-500 dark:text-gray-400 font-body mb-1">{label}</p>
      <p className="font-mono text-sm font-medium text-gray-900 dark:text-white">
        {Number(payload[0].value).toFixed(2)} μg/m³
      </p>
    </div>
  )
}

const PollutantChart = ({ pollutants }) => {
  const { isDark } = useTheme()

  const sortedData = useMemo(() => {
    return Object.entries(POLLUTANTS)
      .map(([key, meta]) => ({
        name: meta.label,
        value: pollutants?.[key] ?? 0,
        color: isDark ? meta.darkColor : meta.color,
      }))
      .sort((a, b) => b.value - a.value)
  }, [pollutants, isDark])

  const trendData = useMemo(() => {
    const base = pollutants?.pm2_5 ?? 10
    return Array.from({ length: 6 }, (_, i) => ({
      time: `T-${5 - i}h`,
      pm25: parseFloat((base * (0.7 + Math.random() * 0.6)).toFixed(2)),
    }))
  }, [pollutants])

  const axisStyle = {
    fontSize: 11,
    fill: isDark ? '#6B7280' : '#9CA3AF',
    fontFamily: '"JetBrains Mono", monospace',
  }

  const gridColor = isDark ? '#111111' : '#F9FAFB'
  const accentColor = isDark ? '#60A5FA' : '#3B82F6'

  return (
    <div className="space-y-8 animate-slide-up">
      <div>
        <h2 className="font-body text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-5">
          Pollutant Levels
        </h2>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={sortedData} barSize={32} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke={gridColor} />
            <XAxis dataKey="name" tick={axisStyle} axisLine={false} tickLine={false} />
            <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)' }} />
            <Bar dataKey="value" radius={[6, 6, 0, 0]}>
              {sortedData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div>
        <h2 className="font-body text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-5">
          PM2.5 Trend (Simulated)
        </h2>
        <ResponsiveContainer width="100%" height={140}>
          <AreaChart data={trendData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="pm25Gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={accentColor} stopOpacity={0.15} />
                <stop offset="95%" stopColor={accentColor} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke={gridColor} />
            <XAxis dataKey="time" tick={axisStyle} axisLine={false} tickLine={false} />
            <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="pm25"
              stroke={accentColor}
              strokeWidth={1.5}
              fill="url(#pm25Gradient)"
              dot={false}
              activeDot={{ r: 4, fill: accentColor, stroke: 'none' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default PollutantChart

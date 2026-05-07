import { useMemo } from 'react'
import { POLLUTANTS } from '../../utils/constants'

const StatRow = ({ label, value, unit }) => (
  <div className="flex items-center justify-between py-3 border-b border-gray-50 dark:border-gray-900 last:border-0">
    <span className="text-sm text-gray-500 dark:text-gray-400 font-body">{label}</span>
    <span className="font-mono text-sm text-gray-900 dark:text-white">
      {typeof value === 'number' ? value.toFixed(2) : value}
      {unit && <span className="text-gray-400 dark:text-gray-600 ml-1 text-xs">{unit}</span>}
    </span>
  </div>
)

const CityInfoSection = ({ data }) => {
  // Memoize pollutant rows sorted by value desc
  const pollutantRows = useMemo(() => {
    return Object.entries(POLLUTANTS)
      .map(([key, meta]) => ({
        key,
        label: meta.label,
        value: data?.pollutants?.[key] ?? 0,
        unit: meta.unit,
      }))
      .sort((a, b) => b.value - a.value)
  }, [data])

  if (!data) return null

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Location info */}
      <div>
        <h2 className="font-body text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-4">
          Location
        </h2>
        <div className="rounded-2xl border border-gray-100 dark:border-gray-900 overflow-hidden">
          <div className="px-5">
            <StatRow label="Region" value={data.region || '—'} />
            <StatRow label="Latitude" value={data.lat?.toFixed(4)} unit="°N" />
            <StatRow label="Longitude" value={data.lon?.toFixed(4)} unit="°E" />
            <StatRow label="Local Time" value={data.localtime?.split(' ')[1] || '—'} />
          </div>
        </div>
      </div>

      {/* Pollutant breakdown */}
      <div>
        <h2 className="font-body text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-4">
          Pollutants (sorted)
        </h2>
        <div className="rounded-2xl border border-gray-100 dark:border-gray-900 overflow-hidden">
          <div className="px-5">
            {pollutantRows.map(row => (
              <StatRow key={row.key} label={row.label} value={row.value} unit={row.unit} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CityInfoSection

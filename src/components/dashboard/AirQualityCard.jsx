import { getAqiInfo } from '../../utils/constants'

const AirQualityCard = ({ city, country, aqi, condition, tempC, humidity, windKph, localtime, fetchedAt }) => {
  const aqiInfo = getAqiInfo(aqi)

  const formattedTime = fetchedAt
    ? new Date(fetchedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : '—'

  return (
    <div className="animate-slide-up">
      {/* City + Country */}
      <div className="mb-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl md:text-5xl text-gray-900 dark:text-white leading-none">
              {city}
            </h1>
            <p className="mt-2 text-gray-400 dark:text-gray-500 font-body text-sm tracking-wide">
              {country} · {localtime?.split(' ')[0]}
            </p>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="font-mono text-3xl font-medium text-gray-900 dark:text-white">
              {Math.round(tempC)}°C
            </div>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1 font-body">{condition}</p>
          </div>
        </div>
      </div>

      {/* AQI Badge */}
      <div className="flex items-center gap-4 mb-8">
        <div className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-gray-100 dark:border-gray-900 bg-gray-50 dark:bg-gray-950">
          <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: aqiInfo.color }} />
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-2xl font-medium text-gray-900 dark:text-white">{aqi}</span>
              <span className="text-xs text-gray-400 dark:text-gray-500 font-body">US AQI</span>
            </div>
            <span className={`text-xs font-body font-medium ${aqiInfo.text}`}>{aqiInfo.label}</span>
          </div>
        </div>

        {/* Weather stats */}
        <div className="flex gap-4 text-sm">
          <div className="text-center">
            <div className="font-mono text-gray-900 dark:text-white font-medium">{humidity}%</div>
            <div className="text-xs text-gray-400 dark:text-gray-500 font-body">Humidity</div>
          </div>
          <div className="text-center">
            <div className="font-mono text-gray-900 dark:text-white font-medium">{Math.round(windKph)}</div>
            <div className="text-xs text-gray-400 dark:text-gray-500 font-body">km/h Wind</div>
          </div>
        </div>
      </div>

      {/* Last updated */}
      <p className="text-xs text-gray-300 dark:text-gray-700 font-mono">
        Updated at {formattedTime}
      </p>
    </div>
  )
}

export default AirQualityCard

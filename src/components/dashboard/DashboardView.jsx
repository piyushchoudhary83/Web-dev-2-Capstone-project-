import AirQualityCard from './AirQualityCard'
import PollutantChart from './PollutantChart'
import CityInfoSection from './CityInfoSection'
import LoadingSpinner from '../common/LoadingSpinner'
import useAutoRefresh from '../../hooks/useAutoRefresh'
import { useCallback } from 'react'

const ErrorView = ({ message, onRetry }) => (
  <div className="py-20 text-center animate-fade-in">
    <div className="text-4xl mb-4">🌫️</div>
    <h2 className="font-display text-xl text-gray-800 dark:text-gray-200 mb-2">
      Could not load data
    </h2>
    <p className="text-sm text-gray-400 dark:text-gray-500 font-body mb-6 max-w-sm mx-auto">
      {message}
    </p>
    <button
      onClick={onRetry}
      className="px-6 py-2.5 bg-gray-900 dark:bg-white text-white dark:text-black text-sm font-body font-medium rounded-full hover:opacity-80 transition-opacity"
    >
      Retry
    </button>
  </div>
)

const DashboardView = ({ data, loading, error, refetch }) => {
  const stableRefetch = useCallback(() => refetch(), [refetch])
  const { minutesLeft } = useAutoRefresh(stableRefetch)

  if (loading && !data) {
    return (
      <div className="py-32 flex items-center justify-center">
        <LoadingSpinner size="lg" label="Fetching air quality data" />
      </div>
    )
  }

  if (error && !data) {
    return <ErrorView message={error} onRetry={refetch} />
  }

  if (!data) return null

  return (
    <div className="animate-fade-in">
      {/* Auto-refresh indicator */}
      <div className="flex items-center justify-end gap-2 mb-8">
        {loading && (
          <span className="text-xs text-gray-400 dark:text-gray-600 font-mono animate-pulse-slow">
            Refreshing…
          </span>
        )}
        <div className="flex items-center gap-1.5 text-xs text-gray-300 dark:text-gray-700 font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 dark:bg-green-600 animate-pulse-slow" />
          Auto-refresh in {minutesLeft}m
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left: AQI overview + chart */}
        <div className="lg:col-span-2 space-y-12">
          <AirQualityCard {...data} />
          <PollutantChart pollutants={data.pollutants} />
        </div>

        {/* Right: detail panel */}
        <div>
          <CityInfoSection data={data} />
        </div>
      </div>
    </div>
  )
}

export default DashboardView

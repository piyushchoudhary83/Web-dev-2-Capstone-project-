import { useEffect } from 'react'
import LayoutWrapper from '../components/layout/LayoutWrapper'
import DashboardView from '../components/dashboard/DashboardView'
import SearchBar from '../components/common/SearchBar'
import useAirQuality from '../hooks/useAirQuality'
import { DEFAULT_CITY } from '../utils/constants'

const Dashboard = () => {
  // Fetch default city on mount
  const { data, loading, error, refetch } = useAirQuality(DEFAULT_CITY)

  return (
    <LayoutWrapper>
      {/* Hero search */}
      <div className="mb-12">
        <h2 className="font-display text-2xl text-gray-900 dark:text-white mb-1">
          Air Quality Overview
        </h2>
        <p className="text-sm text-gray-400 dark:text-gray-500 font-body mb-6">
          Search any city to explore real-time air quality metrics.
        </p>
        <SearchBar />
      </div>

      {/* Default city dashboard */}
      <div>
        <p className="text-xs font-mono text-gray-300 dark:text-gray-700 uppercase tracking-widest mb-6">
          Default · {DEFAULT_CITY}
        </p>
        <DashboardView data={data} loading={loading} error={error} refetch={refetch} />
      </div>
    </LayoutWrapper>
  )
}

export default Dashboard

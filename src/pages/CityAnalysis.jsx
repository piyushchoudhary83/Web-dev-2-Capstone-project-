import { useParams, useNavigate, Link } from 'react-router-dom'
import LayoutWrapper from '../components/layout/LayoutWrapper'
import DashboardView from '../components/dashboard/DashboardView'
import SearchBar from '../components/common/SearchBar'
import useAirQuality from '../hooks/useAirQuality'
import useDebounce from '../hooks/useDebounce'

const CityAnalysis = () => {
  const { name } = useParams()
  const navigate = useNavigate()

  // Decode the city name from URL param
  const cityName = decodeURIComponent(name || '')

  // Debounce the city name to avoid re-fetching on rapid navigations
  const debouncedCity = useDebounce(cityName, 300)

  const { data, loading, error, refetch } = useAirQuality(debouncedCity)

  return (
    <LayoutWrapper>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-8 text-sm font-body">
        <Link to="/" className="text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">
          Dashboard
        </Link>
        <span className="text-gray-300 dark:text-gray-700">/</span>
        <span className="text-gray-900 dark:text-white font-medium">{cityName}</span>
      </div>

      {/* Search for another city */}
      <div className="mb-10">
        <SearchBar compact />
      </div>

      {/* City data */}
      <DashboardView data={data} loading={loading} error={error} refetch={refetch} />
    </LayoutWrapper>
  )
}

export default CityAnalysis

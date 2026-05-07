import { API_BASE_URL, API_KEY } from './constants'

/**
 * Fetch air quality data for a given city.
 * Returns parsed JSON or throws a typed error.
 */
export const fetchCityAirQuality = async (city, signal) => {
  const url = `${API_BASE_URL}?key=${API_KEY}&q=${encodeURIComponent(city)}&aqi=yes`

  const response = await fetch(url, { signal })

  if (response.status === 400 || response.status === 404) {
    const err = new Error(`City "${city}" not found. Please check the spelling and try again.`)
    err.type = 'NOT_FOUND'
    throw err
  }

  if (!response.ok) {
    const err = new Error(`Server error (${response.status}). Please try again later.`)
    err.type = 'SERVER_ERROR'
    throw err
  }

  const data = await response.json()
  return data
}

/**
 * Normalize raw API response into app-friendly shape.
 */
export const normalizeAirQualityData = (raw) => {
  const { location, current } = raw
  const air = current.air_quality

  return {
    city: location.name,
    country: location.country,
    region: location.region,
    lat: location.lat,
    lon: location.lon,
    localtime: location.localtime,
    tempC: current.temp_c,
    tempF: current.temp_f,
    humidity: current.humidity,
    windKph: current.wind_kph,
    aqi: air['us-epa-index'],
    pollutants: {
      pm2_5: air.pm2_5,
      pm10: air.pm10,
      co: air.co,
    },
    fetchedAt: new Date().toISOString(),
  }
}

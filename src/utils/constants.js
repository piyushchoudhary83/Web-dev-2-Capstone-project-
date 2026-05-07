export const API_BASE_URL = 'https://api.weatherapi.com/v1/current.json'
export const API_KEY = '4164537ee8ba47049c0153047260405'
export const DEFAULT_CITY = 'London'
export const REFRESH_INTERVAL = 300000 // 5 minutes
export const DEBOUNCE_DELAY = 500

export const POLLUTANTS = {
  pm2_5: { label: 'PM2.5', unit: 'μg/m³', color: '#3B82F6', darkColor: '#60A5FA' },
  pm10: { label: 'PM10', unit: 'μg/m³', color: '#8B5CF6', darkColor: '#A78BFA' },
  co: { label: 'CO', unit: 'μg/m³', color: '#10B981', darkColor: '#34D399' },
}

export const AQI_LEVELS = [
  { min: 1, max: 1, label: 'Good', color: '#10B981', bg: 'bg-emerald-500', text: 'text-emerald-600 dark:text-emerald-400' },
  { min: 2, max: 2, label: 'Moderate', color: '#F59E0B', bg: 'bg-amber-500', text: 'text-amber-600 dark:text-amber-400' },
  { min: 3, max: 3, label: 'Unhealthy for Sensitive Groups', color: '#F97316', bg: 'bg-orange-500', text: 'text-orange-600 dark:text-orange-400' },
  { min: 4, max: 4, label: 'Unhealthy', color: '#EF4444', bg: 'bg-red-500', text: 'text-red-600 dark:text-red-400' },
  { min: 5, max: 5, label: 'Very Unhealthy', color: '#8B5CF6', bg: 'bg-purple-500', text: 'text-purple-600 dark:text-purple-400' },
  { min: 6, max: 6, label: 'Hazardous', color: '#991B1B', bg: 'bg-red-900', text: 'text-red-900 dark:text-red-300' },
]

export const getAqiInfo = (aqi) => {
  return AQI_LEVELS.find(l => aqi >= l.min && aqi <= l.max) || AQI_LEVELS[0]
}

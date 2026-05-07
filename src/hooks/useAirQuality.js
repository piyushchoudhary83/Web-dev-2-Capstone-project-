import { useState, useEffect, useRef, useCallback } from 'react'
import { fetchCityAirQuality, normalizeAirQualityData } from '../utils/api'
import { useData } from '../context/DataContext'

/**
 * Core data-fetching hook. Handles loading, error, abort, and caching.
 */
const useAirQuality = (city) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const abortControllerRef = useRef(null)
  const prevCityRef = useRef(null)
  const { getCached, setCache } = useData()

  const fetch_ = useCallback(async (cityName, skipCache = false) => {
    if (!cityName) return

    // Check cache first
    if (!skipCache) {
      const cached = getCached(cityName)
      if (cached) {
        setData(cached)
        setError(null)
        return
      }
    }

    // Abort previous in-flight request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }
    abortControllerRef.current = new AbortController()

    setLoading(true)
    setError(null)

    try {
      const raw = await fetchCityAirQuality(cityName, abortControllerRef.current.signal)
      const normalized = normalizeAirQualityData(raw)
      setData(normalized)
      setCache(cityName, normalized)
    } catch (err) {
      if (err.name === 'AbortError') return
      setError(err.message || 'An unexpected error occurred.')
    } finally {
      setLoading(false)
    }
  }, [getCached, setCache])

  useEffect(() => {
    prevCityRef.current = city
    fetch_(city)

    return () => {
      // Abort on unmount or city change
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
    }
  }, [city, fetch_])

  const refetch = useCallback(() => {
    fetch_(city, true) // skip cache
  }, [city, fetch_])

  return { data, loading, error, refetch }
}

export default useAirQuality

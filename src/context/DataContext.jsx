import { createContext, useContext, useState, useCallback } from 'react'

const DataContext = createContext(null)

export const DataProvider = ({ children }) => {
  // Cache: city name (lowercase) → normalized data
  const [cache, setCache] = useState({})

  const getCached = useCallback((city) => {
    return cache[city.toLowerCase()] || null
  }, [cache])

  const setCache_ = useCallback((city, data) => {
    setCache(prev => ({ ...prev, [city.toLowerCase()]: data }))
  }, [])

  const clearCache = useCallback(() => setCache({}), [])

  return (
    <DataContext.Provider value={{ getCached, setCache: setCache_, clearCache }}>
      {children}
    </DataContext.Provider>
  )
}

export const useData = () => {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used within DataProvider')
  return ctx
}

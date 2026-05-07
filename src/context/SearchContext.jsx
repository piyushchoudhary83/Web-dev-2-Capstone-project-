import { createContext, useContext, useState, useCallback } from 'react'

const SearchContext = createContext(null)

export const SearchProvider = ({ children }) => {
  const [query, setQuery] = useState('')
  const [lastSearch, setLastSearch] = useState('')

  const updateQuery = useCallback((val) => setQuery(val), [])
  const commitSearch = useCallback((val) => {
    setLastSearch(val)
    setQuery(val)
  }, [])

  return (
    <SearchContext.Provider value={{ query, setQuery: updateQuery, lastSearch, commitSearch }}>
      {children}
    </SearchContext.Provider>
  )
}

export const useSearch = () => {
  const ctx = useContext(SearchContext)
  if (!ctx) throw new Error('useSearch must be used within SearchProvider')
  return ctx
}

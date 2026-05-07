import { useState, useCallback, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSearch } from '../../context/SearchContext'

// Reusable form wrapper using children prop
const FormWrapper = ({ children, onSubmit, className = '' }) => (
  <form onSubmit={onSubmit} className={className} noValidate>
    {children}
  </form>
)

const SearchBar = ({ compact = false }) => {
  const navigate = useNavigate()
  const { commitSearch } = useSearch()
  const [inputValue, setInputValue] = useState('')
  const [validationError, setValidationError] = useState('')
  const inputRef = useRef(null)

  const handleChange = useCallback((e) => {
    setInputValue(e.target.value)
    if (validationError) setValidationError('')
  }, [validationError])

  const handleSubmit = useCallback((e) => {
    e.preventDefault()
    const trimmed = inputValue.trim()

    if (!trimmed) {
      setValidationError('Please enter a city name.')
      inputRef.current?.focus()
      return
    }

    commitSearch(trimmed)
    navigate(`/city/${encodeURIComponent(trimmed)}`)
    setInputValue('')
  }, [inputValue, commitSearch, navigate])

  return (
    <FormWrapper onSubmit={handleSubmit} className="w-full max-w-xl">
      <div className="relative flex items-center gap-2">
        <div className="relative flex-1">
          {/* Search icon */}
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 pointer-events-none">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </div>

          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={handleChange}
            placeholder="Search any city…"
            className={`
              w-full pl-10 pr-4 font-body text-sm text-gray-900 dark:text-gray-100
              bg-gray-50 dark:bg-gray-950 
              border border-gray-200 dark:border-gray-800
              rounded-full placeholder:text-gray-400 dark:placeholder:text-gray-600
              focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50
              transition-all duration-200
              ${compact ? 'py-2' : 'py-3'}
              ${validationError ? 'border-red-400 dark:border-red-600 focus:ring-red-500/20' : ''}
            `}
          />
        </div>

        <button
          type="submit"
          className={`
            flex-shrink-0 px-5 font-body font-medium text-sm
            bg-gray-900 dark:bg-white text-white dark:text-black
            rounded-full hover:opacity-80 active:scale-95
            transition-all duration-150
            ${compact ? 'py-2' : 'py-3'}
          `}
        >
          Search
        </button>
      </div>

      {validationError && (
        <p className="mt-2 ml-4 text-xs text-red-500 dark:text-red-400 animate-fade-in">
          {validationError}
        </p>
      )}
    </FormWrapper>
  )
}

export default SearchBar

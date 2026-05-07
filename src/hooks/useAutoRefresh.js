import { useEffect, useRef, useState } from 'react'
import { REFRESH_INTERVAL } from '../utils/constants'

/**
 * Triggers a refetch callback every REFRESH_INTERVAL ms.
 * Returns time until next refresh (for UI indicator).
 */
const useAutoRefresh = (refetch, interval = REFRESH_INTERVAL) => {
  const intervalRef = useRef(null)
  const [countdown, setCountdown] = useState(interval)
  const countdownRef = useRef(interval)

  useEffect(() => {
    countdownRef.current = interval
    setCountdown(interval)

    // Countdown tick every second
    const tickRef = setInterval(() => {
      countdownRef.current -= 1000
      setCountdown(countdownRef.current)
      if (countdownRef.current <= 0) {
        countdownRef.current = interval
        setCountdown(interval)
      }
    }, 1000)

    // Main refresh interval
    intervalRef.current = setInterval(() => {
      refetch()
    }, interval)

    return () => {
      clearInterval(intervalRef.current)
      clearInterval(tickRef)
    }
  }, [refetch, interval])

  const minutesLeft = Math.ceil(countdown / 60000)

  return { minutesLeft }
}

export default useAutoRefresh

import { useState, useCallback } from 'react'

/**
 * Generic hook for API calls with loading and error states
 * @param {Function} apiFunction - API function to call
 * @param {Object} options - Options object
 * @returns {Object} { data, loading, error, execute, reset }
 */
export const useApi = (apiFunction, options = {}) => {
  const { immediate = false, initialData = null } = options
  const [data, setData] = useState(initialData)
  const [loading, setLoading] = useState(immediate)
  const [error, setError] = useState(null)

  const execute = useCallback(
    async (...args) => {
      setLoading(true)
      setError(null)

      try {
        const result = await apiFunction(...args)
        setData(result)
        return result
      } catch (err) {
        setError(err)
        setData(null)
        throw err
      } finally {
        setLoading(false)
      }
    },
    [apiFunction]
  )

  const reset = useCallback(() => {
    setData(initialData)
    setError(null)
    setLoading(false)
  }, [initialData])

  return {
    data,
    loading,
    error,
    execute,
    reset,
  }
}


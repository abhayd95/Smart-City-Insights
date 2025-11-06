import { useState, useEffect } from 'react'
import { getAllCities, getCitiesWithMetrics } from '../services/cityService'

/**
 * Hook to fetch all cities
 * @param {Object} options - Options object
 * @param {boolean} options.withMetrics - Include latest metrics
 * @param {Object} options.params - Query parameters (page, limit, search)
 * @param {boolean} options.enabled - Enable/disable the fetch
 * @returns {Object} { data, loading, error, refetch }
 */
export const useFetchCities = (options = {}) => {
  const { withMetrics = false, params = {}, enabled = true } = options
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchCities = async () => {
    if (!enabled) return

    setLoading(true)
    setError(null)

    try {
      const result = withMetrics
        ? await getCitiesWithMetrics(params)
        : await getAllCities(params)
      setData(result)
    } catch (err) {
      setError(err)
      setData(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCities()
  }, [withMetrics, JSON.stringify(params), enabled])

  return {
    data,
    loading,
    error,
    refetch: fetchCities,
  }
}


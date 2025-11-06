import { useState, useEffect } from 'react'
import { compareMetrics } from '../services/cityService'

/**
 * Hook to compare metrics between two cities
 * @param {number} city1 - First city ID
 * @param {number} city2 - Second city ID
 * @param {Object} options - Options object
 * @param {boolean} options.enabled - Enable/disable the fetch
 * @returns {Object} { data, loading, error, refetch }
 */
export const useCompareMetrics = (city1, city2, options = {}) => {
  const { enabled = true } = options
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchComparison = async () => {
    if (!enabled || !city1 || !city2) {
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const result = await compareMetrics(city1, city2)
      setData(result)
    } catch (err) {
      setError(err)
      setData(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (city1 && city2) {
      fetchComparison()
    }
  }, [city1, city2, enabled])

  return {
    data,
    loading,
    error,
    refetch: fetchComparison,
  }
}


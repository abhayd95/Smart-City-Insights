import { useState, useEffect } from 'react'
import {
  getMetricsByCity,
  getLatestMetrics,
  getMetricsByDateRange,
  getMetricsStatistics,
} from '../services/cityService'

/**
 * Hook to fetch metrics for a city
 * @param {number} cityId - City ID
 * @param {Object} options - Options object
 * @param {string} options.type - 'all', 'latest', 'range', 'statistics'
 * @param {string} options.startDate - Start date for range (YYYY-MM-DD)
 * @param {string} options.endDate - End date for range (YYYY-MM-DD)
 * @param {number} options.days - Number of days for statistics
 * @param {Object} options.params - Additional query parameters
 * @param {boolean} options.enabled - Enable/disable the fetch
 * @returns {Object} { data, loading, error, refetch }
 */
export const useFetchMetrics = (cityId, options = {}) => {
  const {
    type = 'latest',
    startDate,
    endDate,
    days = 30,
    params = {},
    enabled = true,
  } = options

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchMetrics = async () => {
    if (!enabled || !cityId) {
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    try {
      let result

      switch (type) {
        case 'latest':
          result = await getLatestMetrics(cityId)
          break
        case 'all':
          result = await getMetricsByCity(cityId, params)
          break
        case 'range':
          if (!startDate || !endDate) {
            throw new Error('Start date and end date are required for range type')
          }
          result = await getMetricsByDateRange(cityId, startDate, endDate, params)
          break
        case 'statistics':
          result = await getMetricsStatistics(cityId, days)
          break
        default:
          result = await getLatestMetrics(cityId)
      }

      setData(result)
    } catch (err) {
      setError(err)
      setData(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMetrics()
  }, [cityId, type, startDate, endDate, days, JSON.stringify(params), enabled])

  return {
    data,
    loading,
    error,
    refetch: fetchMetrics,
  }
}


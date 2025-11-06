import { useState, useEffect } from 'react'
import {
  getInsights,
  getDashboardData,
  getTrendAnalysis,
  getRecommendations,
  getAnalyticsAverages,
} from '../services/cityService'

/**
 * Hook to fetch insights for a city
 * @param {number} cityId - City ID
 * @param {Object} options - Options object
 * @param {string} options.type - 'insights', 'dashboard', 'trends', 'recommendations', 'averages'
 * @param {string} options.metric - Metric filter for averages
 * @param {boolean} options.enabled - Enable/disable the fetch
 * @returns {Object} { data, loading, error, refetch }
 */
export const useInsights = (cityId, options = {}) => {
  const { type = 'insights', metric = null, enabled = true } = options
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchInsights = async () => {
    if (!enabled || !cityId) {
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    try {
      let result

      switch (type) {
        case 'insights':
          result = await getInsights(cityId)
          break
        case 'dashboard':
          result = await getDashboardData(cityId)
          break
        case 'trends':
          result = await getTrendAnalysis(cityId)
          break
        case 'recommendations':
          result = await getRecommendations(cityId)
          break
        case 'averages':
          result = await getAnalyticsAverages(cityId, metric)
          break
        default:
          result = await getInsights(cityId)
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
    fetchInsights()
  }, [cityId, type, metric, enabled])

  return {
    data,
    loading,
    error,
    refetch: fetchInsights,
  }
}


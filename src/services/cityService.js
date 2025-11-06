import { api, retryRequest, handleApiError } from '../utils/api'

// Cache for storing API responses
const cache = new Map()
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

// Cache helper
const getCachedData = (key) => {
  const cached = cache.get(key)
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data
  }
  cache.delete(key)
  return null
}

const setCachedData = (key, data) => {
  cache.set(key, {
    data,
    timestamp: Date.now(),
  })
}

// Clear cache helper
export const clearCache = (pattern = null) => {
  if (pattern) {
    for (const key of cache.keys()) {
      if (key.includes(pattern)) {
        cache.delete(key)
      }
    }
  } else {
    cache.clear()
  }
}

/**
 * Get all cities with pagination
 * @param {Object} params - Query parameters (page, limit, search)
 * @returns {Promise} API response
 */
export const getAllCities = async (params = {}) => {
  try {
    const cacheKey = `cities_${JSON.stringify(params)}`
    const cached = getCachedData(cacheKey)
    if (cached) return cached

    const response = await retryRequest(() =>
      api.get('/cities', { params })
    )

    setCachedData(cacheKey, response.data)
    return response.data
  } catch (error) {
    throw handleApiError(error)
  }
}

/**
 * Get single city by ID
 * @param {number} cityId - City ID
 * @returns {Promise} API response
 */
export const getCityData = async (cityId) => {
  try {
    const cacheKey = `city_${cityId}`
    const cached = getCachedData(cacheKey)
    if (cached) return cached

    const response = await retryRequest(() => api.get(`/cities/${cityId}`))

    setCachedData(cacheKey, response.data)
    return response.data
  } catch (error) {
    throw handleApiError(error)
  }
}

/**
 * Get cities with latest metrics
 * @param {Object} params - Query parameters (page, limit)
 * @returns {Promise} API response
 */
export const getCitiesWithMetrics = async (params = {}) => {
  try {
    const cacheKey = `cities_metrics_${JSON.stringify(params)}`
    const cached = getCachedData(cacheKey)
    if (cached) return cached

    const response = await retryRequest(() =>
      api.get('/cities/with-metrics', { params })
    )

    setCachedData(cacheKey, response.data)
    return response.data
  } catch (error) {
    throw handleApiError(error)
  }
}

/**
 * Get metrics for a city
 * @param {number} cityId - City ID
 * @param {Object} params - Query parameters (page, limit)
 * @returns {Promise} API response
 */
export const getMetricsByCity = async (cityId, params = {}) => {
  try {
    const cacheKey = `metrics_${cityId}_${JSON.stringify(params)}`
    const cached = getCachedData(cacheKey)
    if (cached) return cached

    const response = await retryRequest(() =>
      api.get(`/metrics/city/${cityId}`, { params })
    )

    setCachedData(cacheKey, response.data)
    return response.data
  } catch (error) {
    throw handleApiError(error)
  }
}

/**
 * Get latest metrics for a city
 * @param {number} cityId - City ID
 * @returns {Promise} API response
 */
export const getLatestMetrics = async (cityId) => {
  try {
    const cacheKey = `metrics_latest_${cityId}`
    const cached = getCachedData(cacheKey)
    if (cached) return cached

    const response = await retryRequest(() =>
      api.get(`/metrics/city/${cityId}/latest`)
    )

    setCachedData(cacheKey, response.data)
    return response.data
  } catch (error) {
    throw handleApiError(error)
  }
}

/**
 * Get metrics by date range
 * @param {number} cityId - City ID
 * @param {string} startDate - Start date (YYYY-MM-DD)
 * @param {string} endDate - End date (YYYY-MM-DD)
 * @param {Object} params - Additional query parameters
 * @returns {Promise} API response
 */
export const getMetricsByDateRange = async (
  cityId,
  startDate,
  endDate,
  params = {}
) => {
  try {
    const cacheKey = `metrics_range_${cityId}_${startDate}_${endDate}_${JSON.stringify(params)}`
    const cached = getCachedData(cacheKey)
    if (cached) return cached

    const response = await retryRequest(() =>
      api.get(`/metrics/city/${cityId}/range`, {
        params: { startDate, endDate, ...params },
      })
    )

    setCachedData(cacheKey, response.data)
    return response.data
  } catch (error) {
    throw handleApiError(error)
  }
}

/**
 * Compare metrics between two cities
 * @param {number} city1 - First city ID
 * @param {number} city2 - Second city ID
 * @returns {Promise} API response
 */
export const compareMetrics = async (city1, city2) => {
  try {
    const cacheKey = `compare_${city1}_${city2}`
    const cached = getCachedData(cacheKey)
    if (cached) return cached

    const response = await retryRequest(() =>
      api.get('/metrics/compare', {
        params: { city1, city2 },
      })
    )

    setCachedData(cacheKey, response.data)
    return response.data
  } catch (error) {
    throw handleApiError(error)
  }
}

/**
 * Get metrics statistics for a city
 * @param {number} cityId - City ID
 * @param {number} days - Number of days (default: 30)
 * @returns {Promise} API response
 */
export const getMetricsStatistics = async (cityId, days = 30) => {
  try {
    const cacheKey = `metrics_stats_${cityId}_${days}`
    const cached = getCachedData(cacheKey)
    if (cached) return cached

    const response = await retryRequest(() =>
      api.get(`/metrics/city/${cityId}/statistics`, {
        params: { days },
      })
    )

    setCachedData(cacheKey, response.data)
    return response.data
  } catch (error) {
    throw handleApiError(error)
  }
}

/**
 * Get insights for a city
 * @param {number} cityId - City ID
 * @returns {Promise} API response
 */
export const getInsights = async (cityId) => {
  try {
    const cacheKey = `insights_${cityId}`
    const cached = getCachedData(cacheKey)
    if (cached) return cached

    const response = await retryRequest(() =>
      api.get(`/public/insights/${cityId}`)
    )

    setCachedData(cacheKey, response.data)
    return response.data
  } catch (error) {
    throw handleApiError(error)
  }
}

/**
 * Get dashboard data for a city
 * @param {number} cityId - City ID
 * @returns {Promise} API response
 */
export const getDashboardData = async (cityId) => {
  try {
    const cacheKey = `dashboard_${cityId}`
    const cached = getCachedData(cacheKey)
    if (cached) return cached

    const response = await retryRequest(() =>
      api.get(`/public/dashboard/${cityId}`)
    )

    setCachedData(cacheKey, response.data)
    return response.data
  } catch (error) {
    throw handleApiError(error)
  }
}

/**
 * Get trend analysis for a city
 * @param {number} cityId - City ID
 * @returns {Promise} API response
 */
export const getTrendAnalysis = async (cityId) => {
  try {
    const cacheKey = `trends_${cityId}`
    const cached = getCachedData(cacheKey)
    if (cached) return cached

    const response = await retryRequest(() =>
      api.get(`/analytics/city/${cityId}/trends`)
    )

    setCachedData(cacheKey, response.data)
    return response.data
  } catch (error) {
    throw handleApiError(error)
  }
}

/**
 * Get recommendations for a city
 * @param {number} cityId - City ID
 * @returns {Promise} API response
 */
export const getRecommendations = async (cityId) => {
  try {
    const cacheKey = `recommendations_${cityId}`
    const cached = getCachedData(cacheKey)
    if (cached) return cached

    const response = await retryRequest(() =>
      api.get(`/analytics/city/${cityId}/recommendations`)
    )

    setCachedData(cacheKey, response.data)
    return response.data
  } catch (error) {
    throw handleApiError(error)
  }
}

/**
 * Get analytics averages for a city
 * @param {number} cityId - City ID
 * @param {string} metric - Optional metric filter
 * @returns {Promise} API response
 */
export const getAnalyticsAverages = async (cityId, metric = null) => {
  try {
    const cacheKey = `averages_${cityId}_${metric || 'all'}`
    const cached = getCachedData(cacheKey)
    if (cached) return cached

    const response = await retryRequest(() =>
      api.get(`/analytics/city/${cityId}/averages`, {
        params: metric ? { metric } : {},
      })
    )

    setCachedData(cacheKey, response.data)
    return response.data
  } catch (error) {
    throw handleApiError(error)
  }
}

/**
 * Submit feedback
 * @param {Object} data - Feedback data
 * @returns {Promise} API response
 */
export const submitFeedback = async (data) => {
  try {
    const response = await retryRequest(() =>
      api.post('/feedback', data) // Assuming this endpoint exists
    )
    return response.data
  } catch (error) {
    throw handleApiError(error)
  }
}


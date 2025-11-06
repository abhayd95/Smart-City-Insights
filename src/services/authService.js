import { api, retryRequest, handleApiError } from '../utils/api'

/**
 * Register new user
 * @param {Object} userData - User registration data
 * @returns {Promise} API response with token
 */
export const register = async (userData) => {
  try {
    const response = await retryRequest(() =>
      api.post('/users/register', userData)
    )

    if (response.data.token) {
      localStorage.setItem('token', response.data.token)
      localStorage.setItem('user', JSON.stringify(response.data.data))
    }

    return response.data
  } catch (error) {
    throw handleApiError(error)
  }
}

/**
 * Login user
 * @param {Object} credentials - Email and password
 * @returns {Promise} API response with token
 */
export const login = async (credentials) => {
  try {
    const response = await retryRequest(() =>
      api.post('/users/login', credentials)
    )

    if (response.data.token) {
      localStorage.setItem('token', response.data.token)
      localStorage.setItem('user', JSON.stringify(response.data.data))
    }

    return response.data
  } catch (error) {
    throw handleApiError(error)
  }
}

/**
 * Logout user
 */
export const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  window.location.href = '/'
}

/**
 * Get current user profile
 * @returns {Promise} API response
 */
export const getCurrentUser = async () => {
  try {
    const response = await retryRequest(() => api.get('/users/profile'))
    return response.data
  } catch (error) {
    throw handleApiError(error)
  }
}

/**
 * Update user profile
 * @param {Object} userData - Updated user data
 * @returns {Promise} API response
 */
export const updateProfile = async (userData) => {
  try {
    const response = await retryRequest(() =>
      api.put('/users/profile', userData)
    )

    // Update stored user data
    if (response.data.data) {
      localStorage.setItem('user', JSON.stringify(response.data.data))
    }

    return response.data
  } catch (error) {
    throw handleApiError(error)
  }
}

/**
 * Get user preferences
 * @returns {Promise} API response
 */
export const getUserPreferences = async () => {
  try {
    const response = await retryRequest(() => api.get('/users/preferences'))
    return response.data
  } catch (error) {
    throw handleApiError(error)
  }
}

/**
 * Set user preferences
 * @param {Object} preferences - User preferences
 * @returns {Promise} API response
 */
export const setUserPreferences = async (preferences) => {
  try {
    const response = await retryRequest(() =>
      api.post('/users/preferences', preferences)
    )
    return response.data
  } catch (error) {
    throw handleApiError(error)
  }
}

/**
 * Get stored token
 * @returns {string|null} JWT token
 */
export const getToken = () => {
  return localStorage.getItem('token')
}

/**
 * Get stored user data
 * @returns {Object|null} User data
 */
export const getUser = () => {
  const user = localStorage.getItem('user')
  return user ? JSON.parse(user) : null
}

/**
 * Check if user is authenticated
 * @returns {boolean} Authentication status
 */
export const isAuthenticated = () => {
  return !!getToken()
}

/**
 * Refresh token (if needed in future)
 * @returns {Promise} API response
 */
export const refreshToken = async () => {
  try {
    // This would be implemented if your backend supports token refresh
    const response = await retryRequest(() => api.post('/auth/refresh'))
    if (response.data.token) {
      localStorage.setItem('token', response.data.token)
    }
    return response.data
  } catch (error) {
    logout()
    throw handleApiError(error)
  }
}


// Validation middleware for request validation

const validateCity = (req, res, next) => {
  const { name, latitude, longitude } = req.body

  if (!name || !latitude || !longitude) {
    return res.status(400).json({
      success: false,
      error: 'Name, latitude, and longitude are required',
    })
  }

  if (typeof name !== 'string' || name.trim().length === 0) {
    return res.status(400).json({
      success: false,
      error: 'Name must be a non-empty string',
    })
  }

  const lat = parseFloat(latitude)
  const lng = parseFloat(longitude)

  if (isNaN(lat) || lat < -90 || lat > 90) {
    return res.status(400).json({
      success: false,
      error: 'Latitude must be a number between -90 and 90',
    })
  }

  if (isNaN(lng) || lng < -180 || lng > 180) {
    return res.status(400).json({
      success: false,
      error: 'Longitude must be a number between -180 and 180',
    })
  }

  next()
}

const validateMetrics = (req, res, next) => {
  const { city_id, aqi, traffic, safety, transport } = req.body

  if (!city_id) {
    return res.status(400).json({
      success: false,
      error: 'City ID is required',
    })
  }

  if (isNaN(parseInt(city_id))) {
    return res.status(400).json({
      success: false,
      error: 'City ID must be a valid number',
    })
  }

  // Validate AQI if provided
  if (aqi !== undefined) {
    const aqiNum = parseFloat(aqi)
    if (isNaN(aqiNum) || aqiNum < 0 || aqiNum > 500) {
      return res.status(400).json({
        success: false,
        error: 'AQI must be a number between 0 and 500',
      })
    }
  }

  // Validate traffic if provided
  if (traffic !== undefined) {
    const trafficNum = parseFloat(traffic)
    if (isNaN(trafficNum) || trafficNum < 0 || trafficNum > 100) {
      return res.status(400).json({
        success: false,
        error: 'Traffic must be a number between 0 and 100',
      })
    }
  }

  // Validate safety if provided
  if (safety !== undefined) {
    const safetyNum = parseInt(safety)
    if (isNaN(safetyNum) || safetyNum < 0 || safetyNum > 100) {
      return res.status(400).json({
        success: false,
        error: 'Safety must be a number between 0 and 100',
      })
    }
  }

  // Validate transport if provided
  if (transport !== undefined) {
    const transportNum = parseFloat(transport)
    if (isNaN(transportNum) || transportNum < 0 || transportNum > 100) {
      return res.status(400).json({
        success: false,
        error: 'Transport must be a number between 0 and 100',
      })
    }
  }

  next()
}

const validateUser = (req, res, next) => {
  const { email, password, full_name } = req.body

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      error: 'Email and password are required',
    })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid email format',
    })
  }

  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      error: 'Password must be at least 6 characters long',
    })
  }

  if (req.path.includes('register') && !full_name) {
    return res.status(400).json({
      success: false,
      error: 'Full name is required for registration',
    })
  }

  next()
}

const validatePagination = (req, res, next) => {
  const page = parseInt(req.query.page) || 1
  const limit = parseInt(req.query.limit) || 10

  if (page < 1) {
    return res.status(400).json({
      success: false,
      error: 'Page must be greater than 0',
    })
  }

  if (limit < 1 || limit > 100) {
    return res.status(400).json({
      success: false,
      error: 'Limit must be between 1 and 100',
    })
  }

  req.pagination = { page, limit }
  next()
}

const validateDateRange = (req, res, next) => {
  const { startDate, endDate } = req.query

  if (!startDate || !endDate) {
    return res.status(400).json({
      success: false,
      error: 'Start date and end date are required (format: YYYY-MM-DD)',
    })
  }

  const dateRegex = /^\d{4}-\d{2}-\d{2}$/
  if (!dateRegex.test(startDate) || !dateRegex.test(endDate)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid date format. Use YYYY-MM-DD',
    })
  }

  const start = new Date(startDate)
  const end = new Date(endDate)

  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    return res.status(400).json({
      success: false,
      error: 'Invalid date values',
    })
  }

  if (start > end) {
    return res.status(400).json({
      success: false,
      error: 'Start date must be before end date',
    })
  }

  req.dateRange = { startDate, endDate }
  next()
}

const validateCityId = (req, res, next) => {
  const cityId = req.params.cityId || req.params.id

  if (!cityId || isNaN(parseInt(cityId))) {
    return res.status(400).json({
      success: false,
      error: 'Valid city ID is required',
    })
  }

  req.cityId = parseInt(cityId)
  next()
}

module.exports = {
  validateCity,
  validateMetrics,
  validateUser,
  validatePagination,
  validateDateRange,
  validateCityId,
}


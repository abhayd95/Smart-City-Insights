const Metric = require('../models/Metric')

// @desc    Get metrics by city
// @route   GET /api/metrics/city/:cityId
// @access  Public
const getMetricsByCity = async (req, res, next) => {
  try {
    const { cityId } = req.params
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 50

    if (!cityId || isNaN(cityId)) {
      return res.status(400).json({
        success: false,
        error: 'Valid city ID is required',
      })
    }

    const result = await Metric.getByCity(cityId, page, limit)

    res.status(200).json({
      success: true,
      ...result,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get latest metrics for a city
// @route   GET /api/metrics/city/:cityId/latest
// @access  Public
const getLatestMetrics = async (req, res, next) => {
  try {
    const { cityId } = req.params

    if (!cityId || isNaN(cityId)) {
      return res.status(400).json({
        success: false,
        error: 'Valid city ID is required',
      })
    }

    const metrics = await Metric.getLatest(cityId)

    if (!metrics) {
      return res.status(404).json({
        success: false,
        error: 'No metrics found for this city',
      })
    }

    res.status(200).json({
      success: true,
      data: metrics,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get metrics by date range
// @route   GET /api/metrics/city/:cityId/range
// @access  Public
const getMetricsByDateRange = async (req, res, next) => {
  try {
    const { cityId } = req.params
    const { startDate, endDate } = req.query
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 100

    if (!cityId || isNaN(cityId)) {
      return res.status(400).json({
        success: false,
        error: 'Valid city ID is required',
      })
    }

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        error: 'Start date and end date are required (format: YYYY-MM-DD)',
      })
    }

    // Validate date format
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/
    if (!dateRegex.test(startDate) || !dateRegex.test(endDate)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid date format. Use YYYY-MM-DD',
      })
    }

    if (new Date(startDate) > new Date(endDate)) {
      return res.status(400).json({
        success: false,
        error: 'Start date must be before end date',
      })
    }

    const result = await Metric.getByDateRange(cityId, startDate, endDate, page, limit)

    res.status(200).json({
      success: true,
      ...result,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Upload new metrics
// @route   POST /api/metrics
// @access  Private/Admin
const uploadMetrics = async (req, res, next) => {
  try {
    const {
      city_id,
      aqi,
      pm25,
      pm10,
      traffic,
      safety,
      transport,
      population_density,
    } = req.body

    // Validation
    if (!city_id) {
      return res.status(400).json({
        success: false,
        error: 'City ID is required',
      })
    }

    // Validate numeric values
    if (aqi !== undefined && (isNaN(aqi) || aqi < 0 || aqi > 500)) {
      return res.status(400).json({
        success: false,
        error: 'AQI must be between 0 and 500',
      })
    }

    if (traffic !== undefined && (isNaN(traffic) || traffic < 0 || traffic > 100)) {
      return res.status(400).json({
        success: false,
        error: 'Traffic must be between 0 and 100',
      })
    }

    if (safety !== undefined && (isNaN(safety) || safety < 0 || safety > 100)) {
      return res.status(400).json({
        success: false,
        error: 'Safety must be between 0 and 100',
      })
    }

    if (transport !== undefined && (isNaN(transport) || transport < 0 || transport > 100)) {
      return res.status(400).json({
        success: false,
        error: 'Transport must be between 0 and 100',
      })
    }

    const metric = await Metric.create({
      city_id: parseInt(city_id),
      aqi: aqi ? parseFloat(aqi) : null,
      pm25: pm25 ? parseFloat(pm25) : null,
      pm10: pm10 ? parseFloat(pm10) : null,
      traffic: traffic ? parseFloat(traffic) : null,
      safety: safety ? parseInt(safety) : null,
      transport: transport ? parseFloat(transport) : null,
      population_density: population_density ? parseFloat(population_density) : null,
    })

    res.status(201).json({
      success: true,
      message: 'Metrics uploaded successfully',
      data: metric,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Compare metrics between two cities
// @route   GET /api/metrics/compare
// @access  Public
// @query   city1, city2
const getMetricsComparison = async (req, res, next) => {
  try {
    const { city1, city2 } = req.query

    if (!city1 || !city2) {
      return res.status(400).json({
        success: false,
        error: 'Both city1 and city2 query parameters are required',
      })
    }

    const city1Id = parseInt(city1)
    const city2Id = parseInt(city2)

    if (isNaN(city1Id) || isNaN(city2Id)) {
      return res.status(400).json({
        success: false,
        error: 'City IDs must be valid numbers',
      })
    }

    if (city1Id === city2Id) {
      return res.status(400).json({
        success: false,
        error: 'Cannot compare a city with itself',
      })
    }

    const comparison = await Metric.compare(city1Id, city2Id)

    if (!comparison) {
      return res.status(404).json({
        success: false,
        error: 'Metrics not found for one or both cities',
      })
    }

    res.status(200).json({
      success: true,
      data: comparison,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get metrics statistics
// @route   GET /api/metrics/city/:cityId/statistics
// @access  Public
const getMetricsStatistics = async (req, res, next) => {
  try {
    const { cityId } = req.params
    const days = parseInt(req.query.days) || 30

    if (!cityId || isNaN(cityId)) {
      return res.status(400).json({
        success: false,
        error: 'Valid city ID is required',
      })
    }

    if (days < 1 || days > 365) {
      return res.status(400).json({
        success: false,
        error: 'Days must be between 1 and 365',
      })
    }

    const statistics = await Metric.getStatistics(cityId, days)

    res.status(200).json({
      success: true,
      data: statistics,
      period: `${days} days`,
    })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  getMetricsByCity,
  getLatestMetrics,
  getMetricsByDateRange,
  uploadMetrics,
  getMetricsComparison,
  getMetricsStatistics,
}


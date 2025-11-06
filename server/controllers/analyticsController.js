const Analytics = require('../models/Analytics')

// @desc    Calculate weekly average
// @route   GET /api/analytics/city/:cityId/weekly/:metric
// @access  Public
const calculateWeeklyAverage = async (req, res, next) => {
  try {
    const { cityId, metric } = req.params

    if (!cityId || isNaN(cityId)) {
      return res.status(400).json({
        success: false,
        error: 'Valid city ID is required',
      })
    }

    const validMetrics = ['aqi', 'traffic', 'safety', 'transport', 'pm25', 'pm10']
    if (!validMetrics.includes(metric)) {
      return res.status(400).json({
        success: false,
        error: `Invalid metric. Valid metrics: ${validMetrics.join(', ')}`,
      })
    }

    const result = await Analytics.calculateWeeklyAverage(cityId, metric)

    res.status(200).json({
      success: true,
      data: result,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Calculate monthly average
// @route   GET /api/analytics/city/:cityId/monthly/:metric
// @access  Public
const calculateMonthlyAverage = async (req, res, next) => {
  try {
    const { cityId, metric } = req.params

    if (!cityId || isNaN(cityId)) {
      return res.status(400).json({
        success: false,
        error: 'Valid city ID is required',
      })
    }

    const validMetrics = ['aqi', 'traffic', 'safety', 'transport', 'pm25', 'pm10']
    if (!validMetrics.includes(metric)) {
      return res.status(400).json({
        success: false,
        error: `Invalid metric. Valid metrics: ${validMetrics.join(', ')}`,
      })
    }

    const result = await Analytics.calculateMonthlyAverage(cityId, metric)

    res.status(200).json({
      success: true,
      data: result,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get trend analysis
// @route   GET /api/analytics/city/:cityId/trends
// @access  Public
const getTrendAnalysis = async (req, res, next) => {
  try {
    const { cityId } = req.params

    if (!cityId || isNaN(cityId)) {
      return res.status(400).json({
        success: false,
        error: 'Valid city ID is required',
      })
    }

    const trends = await Analytics.getTrendAnalysis(cityId)

    res.status(200).json({
      success: true,
      data: trends,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get AI recommendations
// @route   GET /api/analytics/city/:cityId/recommendations
// @access  Public
const getRecommendations = async (req, res, next) => {
  try {
    const { cityId } = req.params

    if (!cityId || isNaN(cityId)) {
      return res.status(400).json({
        success: false,
        error: 'Valid city ID is required',
      })
    }

    const recommendations = await Analytics.getRecommendations(cityId)

    res.status(200).json({
      success: true,
      data: recommendations,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get all analytics for a city
// @route   GET /api/analytics/city/:cityId
// @access  Public
const getCityAnalytics = async (req, res, next) => {
  try {
    const { cityId } = req.params

    if (!cityId || isNaN(cityId)) {
      return res.status(400).json({
        success: false,
        error: 'Valid city ID is required',
      })
    }

    // Get all analytics data
    const weeklyAqi = await Analytics.calculateWeeklyAverage(cityId, 'aqi')
    const monthlyAqi = await Analytics.calculateMonthlyAverage(cityId, 'aqi')
    const trends = await Analytics.getTrendAnalysis(cityId)
    const recommendations = await Analytics.getRecommendations(cityId)

    res.status(200).json({
      success: true,
      data: {
        weekly: {
          aqi: weeklyAqi,
        },
        monthly: {
          aqi: monthlyAqi,
        },
        trends,
        recommendations,
      },
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get weekly and monthly averages
// @route   GET /api/analytics/city/:cityId/averages
// @access  Public
// @query   metric (optional)
const getAverages = async (req, res, next) => {
  try {
    const { cityId } = req.params
    const { metric } = req.query

    if (!cityId || isNaN(cityId)) {
      return res.status(400).json({
        success: false,
        error: 'Valid city ID is required',
      })
    }

    const validMetrics = ['aqi', 'traffic', 'safety', 'transport', 'pm25', 'pm10']
    const metricsToProcess = metric ? [metric] : validMetrics

    if (metric && !validMetrics.includes(metric)) {
      return res.status(400).json({
        success: false,
        error: `Invalid metric. Valid metrics: ${validMetrics.join(', ')}`,
      })
    }

    const results = {}

    for (const m of metricsToProcess) {
      try {
        const weekly = await Analytics.calculateWeeklyAverage(cityId, m)
        const monthly = await Analytics.calculateMonthlyAverage(cityId, m)
        results[m] = {
          weekly,
          monthly,
        }
      } catch (error) {
        results[m] = {
          error: error.message,
        }
      }
    }

    res.status(200).json({
      success: true,
      data: results,
    })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  calculateWeeklyAverage,
  calculateMonthlyAverage,
  getTrendAnalysis,
  getRecommendations,
  getCityAnalytics,
  getAverages,
}


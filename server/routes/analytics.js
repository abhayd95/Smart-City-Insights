const express = require('express')
const router = express.Router()
const {
  calculateWeeklyAverage,
  calculateMonthlyAverage,
  getTrendAnalysis,
  getRecommendations,
  getCityAnalytics,
  getAverages,
} = require('../controllers/analyticsController')
const { validateCityId } = require('../middleware/validation')

/**
 * @route   GET /api/analytics/city/:cityId/trends
 * @desc    Get trend analysis for a city
 * @access  Public
 */
router.get('/city/:cityId/trends', validateCityId, getTrendAnalysis)

/**
 * @route   GET /api/analytics/city/:cityId/recommendations
 * @desc    Get AI-generated recommendations for a city
 * @access  Public
 */
router.get('/city/:cityId/recommendations', validateCityId, getRecommendations)

/**
 * @route   GET /api/analytics/city/:cityId/averages
 * @desc    Get weekly and monthly averages for all metrics
 * @access  Public
 * @query   metric (optional) - filter by specific metric
 */
router.get('/city/:cityId/averages', validateCityId, getAverages)

/**
 * @route   GET /api/analytics/city/:cityId/weekly/:metric
 * @desc    Get weekly average for a specific metric
 * @access  Public
 */
router.get('/city/:cityId/weekly/:metric', validateCityId, calculateWeeklyAverage)

/**
 * @route   GET /api/analytics/city/:cityId/monthly/:metric
 * @desc    Get monthly average for a specific metric
 * @access  Public
 */
router.get('/city/:cityId/monthly/:metric', validateCityId, calculateMonthlyAverage)

/**
 * @route   GET /api/analytics/city/:cityId
 * @desc    Get all analytics data for a city
 * @access  Public
 */
router.get('/city/:cityId', validateCityId, getCityAnalytics)

module.exports = router


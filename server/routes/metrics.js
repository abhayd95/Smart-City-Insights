const express = require('express')
const router = express.Router()
const {
  getMetricsByCity,
  getLatestMetrics,
  getMetricsByDateRange,
  uploadMetrics,
  getMetricsComparison,
  getMetricsStatistics,
} = require('../controllers/metricController')
const { protect } = require('../middleware/auth')
const {
  validateCityId,
  validatePagination,
  validateDateRange,
  validateMetrics,
} = require('../middleware/validation')

/**
 * @route   GET /api/metrics/compare
 * @desc    Compare metrics between two cities
 * @access  Public
 * @query   city1, city2
 */
router.get('/compare', getMetricsComparison)

/**
 * @route   GET /api/metrics/city/:cityId/statistics
 * @desc    Get metrics statistics
 * @access  Public
 * @query   days (optional, default: 30)
 */
router.get('/city/:cityId/statistics', validateCityId, getMetricsStatistics)

/**
 * @route   GET /api/metrics/city/:cityId/range
 * @desc    Get metrics by date range
 * @access  Public
 * @query   startDate, endDate, page, limit
 */
router.get(
  '/city/:cityId/range',
  validateCityId,
  validateDateRange,
  validatePagination,
  getMetricsByDateRange
)

/**
 * @route   GET /api/metrics/city/:cityId/latest
 * @desc    Get latest metrics for a city
 * @access  Public
 */
router.get('/city/:cityId/latest', validateCityId, getLatestMetrics)

/**
 * @route   GET /api/metrics/city/:cityId
 * @desc    Get all metrics for a city with pagination
 * @access  Public
 * @query   page, limit
 */
router.get('/city/:cityId', validateCityId, validatePagination, getMetricsByCity)

/**
 * @route   POST /api/metrics
 * @desc    Upload new metrics data
 * @access  Private/Admin
 */
router.post('/', protect, validateMetrics, uploadMetrics)

module.exports = router


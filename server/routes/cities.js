const express = require('express')
const router = express.Router()
const {
  getAllCities,
  getCityById,
  addCity,
  updateCity,
  deleteCity,
  getCitiesWithMetrics,
} = require('../controllers/cityController')
const { protect } = require('../middleware/auth')
const { validateCity, validateCityId, validatePagination } = require('../middleware/validation')

/**
 * @route   GET /api/cities
 * @desc    Get all cities with pagination
 * @access  Public
 * @query   page, limit, search
 */
router.get('/', validatePagination, getAllCities)

/**
 * @route   GET /api/cities/with-metrics
 * @desc    Get all cities with latest metrics
 * @access  Public
 * @query   page, limit
 */
router.get('/with-metrics', validatePagination, getCitiesWithMetrics)

/**
 * @route   GET /api/cities/:id
 * @desc    Get single city by ID
 * @access  Public
 */
router.get('/:id', validateCityId, getCityById)

/**
 * @route   POST /api/cities
 * @desc    Create new city
 * @access  Private/Admin
 */
router.post('/', protect, validateCity, addCity)

/**
 * @route   PUT /api/cities/:id
 * @desc    Update city information
 * @access  Private/Admin
 */
router.put('/:id', protect, validateCityId, updateCity)

/**
 * @route   DELETE /api/cities/:id
 * @desc    Delete city
 * @access  Private/Admin
 */
router.delete('/:id', protect, validateCityId, deleteCity)

module.exports = router


const express = require('express')
const router = express.Router()
const { getDashboardData, getPublicInsights } = require('../controllers/publicController')
const { validateCityId } = require('../middleware/validation')

/**
 * @route   GET /api/public/dashboard/:cityId
 * @desc    Get dashboard data for any city (public access)
 * @access  Public
 */
router.get('/dashboard/:cityId', validateCityId, getDashboardData)

/**
 * @route   GET /api/public/insights/:cityId
 * @desc    Get public insights for a city
 * @access  Public
 */
router.get('/insights/:cityId', validateCityId, getPublicInsights)

module.exports = router


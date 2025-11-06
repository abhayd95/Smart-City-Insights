const express = require('express')
const router = express.Router()
const {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
  setUserPreferences,
  getUserPreferences,
} = require('../controllers/userController')
const { protect } = require('../middleware/auth')
const { validateUser } = require('../middleware/validation')

/**
 * @route   POST /api/users/register
 * @desc    Register new user
 * @access  Public
 */
router.post('/register', validateUser, registerUser)

/**
 * @route   POST /api/users/login
 * @desc    Login user and get JWT token
 * @access  Public
 */
router.post('/login', validateUser, loginUser)

/**
 * @route   GET /api/users/profile
 * @desc    Get current user profile
 * @access  Private
 */
router.get('/profile', protect, getUserProfile)

/**
 * @route   PUT /api/users/profile
 * @desc    Update user profile
 * @access  Private
 */
router.put('/profile', protect, updateUserProfile)

/**
 * @route   POST /api/users/preferences
 * @desc    Save user preferences
 * @access  Private
 */
router.post('/preferences', protect, setUserPreferences)

/**
 * @route   GET /api/users/preferences
 * @desc    Get user preferences
 * @access  Private
 */
router.get('/preferences', protect, getUserPreferences)

module.exports = router


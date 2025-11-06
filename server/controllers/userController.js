const User = require('../models/User')
const jwt = require('jsonwebtoken')

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  })
}

// @desc    Register new user
// @route   POST /api/users/register
// @access  Public
const registerUser = async (req, res, next) => {
  try {
    const { email, password, full_name, role } = req.body

    // Validation
    if (!email || !password || !full_name) {
      return res.status(400).json({
        success: false,
        error: 'Email, password, and full name are required',
      })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid email format',
      })
    }

    // Validate password strength
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        error: 'Password must be at least 6 characters long',
      })
    }

    // Check if user already exists
    const existingUser = await User.getByEmail(email)
    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: 'User with this email already exists',
      })
    }

    // Validate role
    const allowedRoles = ['user', 'admin']
    const userRole = role && allowedRoles.includes(role) ? role : 'user'

    const user = await User.create({
      email,
      password,
      full_name,
      role: userRole,
    })

    const token = generateToken(user.id)

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      data: {
        id: user.id,
        email: user.email,
        full_name: user.full_name,
        role: user.role,
      },
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Login user
// @route   POST /api/users/login
// @access  Public
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: 'Email and password are required',
      })
    }

    // Get user by email
    const user = await User.getByEmail(email)
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Invalid credentials',
      })
    }

    // Verify password
    const isMatch = await User.verifyPassword(user, password)
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        error: 'Invalid credentials',
      })
    }

    const token = generateToken(user.id)

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      data: {
        id: user.id,
        email: user.email,
        full_name: user.full_name,
        role: user.role,
      },
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = async (req, res, next) => {
  try {
    const userId = req.user.id

    const user = await User.getById(userId)

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
      })
    }

    res.status(200).json({
      success: true,
      data: user,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = async (req, res, next) => {
  try {
    const userId = req.user.id
    const { full_name, password } = req.body

    const updateData = {}
    if (full_name) updateData.full_name = full_name
    if (password) {
      if (password.length < 6) {
        return res.status(400).json({
          success: false,
          error: 'Password must be at least 6 characters long',
        })
      }
      updateData.password = password
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        error: 'No valid fields to update',
      })
    }

    const user = await User.update(userId, updateData)

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: user,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Set user preferences
// @route   POST /api/users/preferences
// @access  Private
const setUserPreferences = async (req, res, next) => {
  try {
    const userId = req.user.id
    const preferences = req.body

    if (!preferences || typeof preferences !== 'object') {
      return res.status(400).json({
        success: false,
        error: 'Preferences must be a valid object',
      })
    }

    const user = await User.updatePreferences(userId, preferences)

    res.status(200).json({
      success: true,
      message: 'Preferences saved successfully',
      data: {
        preferences: await User.getPreferences(userId),
      },
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get user preferences
// @route   GET /api/users/preferences
// @access  Private
const getUserPreferences = async (req, res, next) => {
  try {
    const userId = req.user.id

    const preferences = await User.getPreferences(userId)

    res.status(200).json({
      success: true,
      data: preferences || {},
    })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
  setUserPreferences,
  getUserPreferences,
}


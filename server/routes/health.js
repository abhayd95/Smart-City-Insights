const express = require('express')
const router = express.Router()
const { testConnection } = require('../config/database')

// Health check endpoint
router.get('/health', async (req, res) => {
  try {
    const dbConnected = await testConnection()

    res.status(200).json({
      success: true,
      message: 'Server is running',
      timestamp: new Date().toISOString(),
      database: dbConnected ? 'connected' : 'disconnected',
    })
  } catch (error) {
    res.status(503).json({
      success: false,
      message: 'Server health check failed',
      error: error.message,
    })
  }
})

// Database connection test endpoint
router.get('/db-test', async (req, res) => {
  try {
    const dbConnected = await testConnection()

    if (dbConnected) {
      res.status(200).json({
        success: true,
        message: 'Database connection successful',
      })
    } else {
      res.status(503).json({
        success: false,
        message: 'Database connection failed',
      })
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Database test error',
      error: error.message,
    })
  }
})

module.exports = router


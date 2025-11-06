const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const { testConnection, closePool } = require('./config/database')
const errorHandler = require('./middleware/errorHandler')
const logger = require('./middleware/logger')
const { apiLimiter, authLimiter } = require('./middleware/rateLimiter')

// Load environment variables
dotenv.config()

// Initialize Express app
const app = express()

// Port configuration
const PORT = process.env.PORT || 5000

// CORS Configuration
const corsOptions = {
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
  optionsSuccessStatus: 200,
}

// Middleware
app.use(cors(corsOptions))
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))
app.use(logger)

// Rate limiting
app.use('/api/', apiLimiter)
app.use('/api/users/login', authLimiter)
app.use('/api/users/register', authLimiter)

// Routes
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Smart City Insights API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      cities: '/api/cities',
      metrics: '/api/metrics',
      users: '/api/users',
      auth: '/api/auth',
      analytics: '/api/analytics',
      public: '/api/public',
    },
  })
})

// API Routes
app.use('/api/health', require('./routes/health'))
app.use('/api/cities', require('./routes/cities'))
app.use('/api/metrics', require('./routes/metrics'))
app.use('/api/users', require('./routes/auth')) // Users routes are in auth.js
app.use('/api/auth', require('./routes/auth')) // Keep for backward compatibility
app.use('/api/analytics', require('./routes/analytics'))
app.use('/api/public', require('./routes/public'))

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
  })
})

// Error Handler (must be last)
app.use(errorHandler)

// Test database connection on startup
const startServer = async () => {
  try {
    // Test database connection
    const dbConnected = await testConnection()

    if (!dbConnected) {
      console.warn('⚠️  Warning: Database connection failed. Some features may not work.')
    }

    // Start server
    const server = app.listen(PORT, () => {
      console.log(`
╔═══════════════════════════════════════════════════════╗
║   Smart City Insights API Server                     ║
╠═══════════════════════════════════════════════════════╣
║   Server running on port ${PORT}                        ║
║   Environment: ${process.env.NODE_ENV || 'development'.padEnd(30)} ║
║   Database: ${dbConnected ? 'Connected'.padEnd(33)} ║
╚═══════════════════════════════════════════════════════╝
      `)
      console.log(`📍 API URL: http://localhost:${PORT}`)
      console.log(`🔍 Health Check: http://localhost:${PORT}/api/health`)
    })

    // Graceful shutdown
    const gracefulShutdown = async (signal) => {
      console.log(`\n${signal} received. Starting graceful shutdown...`)

      server.close(async () => {
        console.log('HTTP server closed')

        // Close database pool
        await closePool()

        console.log('Graceful shutdown completed')
        process.exit(0)
      })

      // Force close after 10 seconds
      setTimeout(() => {
        console.error('Forced shutdown after timeout')
        process.exit(1)
      }, 10000)
    }

    // Listen for termination signals
    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'))
    process.on('SIGINT', () => gracefulShutdown('SIGINT'))

    // Handle unhandled promise rejections
    process.on('unhandledRejection', (err) => {
      console.error('Unhandled Promise Rejection:', err)
      server.close(() => {
        process.exit(1)
      })
    })

    // Handle uncaught exceptions
    process.on('uncaughtException', (err) => {
      console.error('Uncaught Exception:', err)
      process.exit(1)
    })
  } catch (error) {
    console.error('Failed to start server:', error)
    process.exit(1)
  }
}

// Start the server
startServer()

module.exports = app


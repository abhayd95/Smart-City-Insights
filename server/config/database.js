const mysql = require('mysql2/promise')
require('dotenv').config()

// Create connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'smart_city_db',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
})

// Test database connection
const testConnection = async () => {
  try {
    const connection = await pool.getConnection()
    console.log('✅ Database connected successfully')
    connection.release()
    return true
  } catch (error) {
    console.error('❌ Database connection failed:', error.message)
    return false
  }
}

// Execute query helper
const query = async (sql, params = []) => {
  try {
    const [results] = await pool.execute(sql, params)
    return results
  } catch (error) {
    console.error('Database query error:', error.message)
    throw error
  }
}

// Get connection from pool
const getConnection = async () => {
  try {
    return await pool.getConnection()
  } catch (error) {
    console.error('Failed to get database connection:', error.message)
    throw error
  }
}

// Close all connections (for graceful shutdown)
const closePool = async () => {
  try {
    await pool.end()
    console.log('Database pool closed')
  } catch (error) {
    console.error('Error closing database pool:', error.message)
  }
}

module.exports = {
  pool,
  testConnection,
  query,
  getConnection,
  closePool,
}


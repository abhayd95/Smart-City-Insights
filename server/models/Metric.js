const { query } = require('../config/database')

class Metric {
  // Get metrics by city with pagination
  static async getByCity(cityId, page = 1, limit = 50) {
    const offset = (page - 1) * limit

    const sql = `
      SELECT * FROM city_metrics 
      WHERE city_id = ? 
      ORDER BY created_at DESC 
      LIMIT ? OFFSET ?
    `

    const metrics = await query(sql, [cityId, limit, offset])

    // Get total count
    const [countResult] = await query(
      'SELECT COUNT(*) as total FROM city_metrics WHERE city_id = ?',
      [cityId]
    )
    const total = countResult.total

    return {
      data: metrics,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    }
  }

  // Get latest metrics for a city
  static async getLatest(cityId) {
    const sql = `
      SELECT * FROM city_metrics 
      WHERE city_id = ? 
      ORDER BY created_at DESC 
      LIMIT 1
    `

    const results = await query(sql, [cityId])
    return results.length > 0 ? results[0] : null
  }

  // Get metrics by date range
  static async getByDateRange(cityId, startDate, endDate, page = 1, limit = 100) {
    const offset = (page - 1) * limit

    const sql = `
      SELECT * FROM city_metrics 
      WHERE city_id = ? 
        AND DATE(created_at) BETWEEN ? AND ?
      ORDER BY created_at DESC 
      LIMIT ? OFFSET ?
    `

    const metrics = await query(sql, [cityId, startDate, endDate, limit, offset])

    // Get total count
    const [countResult] = await query(
      `SELECT COUNT(*) as total FROM city_metrics 
       WHERE city_id = ? AND DATE(created_at) BETWEEN ? AND ?`,
      [cityId, startDate, endDate]
    )
    const total = countResult.total

    return {
      data: metrics,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    }
  }

  // Create new metric entry
  static async create(data) {
    const {
      city_id,
      aqi,
      pm25,
      pm10,
      traffic,
      safety,
      transport,
      population_density,
    } = data

    const result = await query(
      `INSERT INTO city_metrics 
       (city_id, aqi, pm25, pm10, traffic, safety, transport, population_density, created_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
      [
        city_id,
        aqi || null,
        pm25 || null,
        pm10 || null,
        traffic || null,
        safety || null,
        transport || null,
        population_density || null,
      ]
    )

    return await this.getById(result.insertId)
  }

  // Get metric by ID
  static async getById(id) {
    const results = await query('SELECT * FROM city_metrics WHERE id = ?', [id])
    return results.length > 0 ? results[0] : null
  }

  // Compare metrics between two cities
  static async compare(city1Id, city2Id) {
    const city1Latest = await this.getLatest(city1Id)
    const city2Latest = await this.getLatest(city2Id)

    if (!city1Latest || !city2Latest) {
      return null
    }

    // Calculate averages for last 7 days
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

    const [city1Avg] = await query(
      `SELECT 
        AVG(aqi) as avg_aqi,
        AVG(traffic) as avg_traffic,
        AVG(safety) as avg_safety,
        AVG(transport) as avg_transport
       FROM city_metrics 
       WHERE city_id = ? AND created_at >= ?`,
      [city1Id, sevenDaysAgo.toISOString().split('T')[0]]
    )

    const [city2Avg] = await query(
      `SELECT 
        AVG(aqi) as avg_aqi,
        AVG(traffic) as avg_traffic,
        AVG(safety) as avg_safety,
        AVG(transport) as avg_transport
       FROM city_metrics 
       WHERE city_id = ? AND created_at >= ?`,
      [city2Id, sevenDaysAgo.toISOString().split('T')[0]]
    )

    return {
      city1: {
        latest: city1Latest,
        averages: city1Avg,
      },
      city2: {
        latest: city2Latest,
        averages: city2Avg,
      },
      comparison: {
        aqi: {
          city1: city1Latest.aqi,
          city2: city2Latest.aqi,
          difference: city1Latest.aqi - city2Latest.aqi,
          winner: city1Latest.aqi < city2Latest.aqi ? 1 : 2,
        },
        traffic: {
          city1: city1Latest.traffic,
          city2: city2Latest.traffic,
          difference: city1Latest.traffic - city2Latest.traffic,
          winner: city1Latest.traffic < city2Latest.traffic ? 1 : 2,
        },
        safety: {
          city1: city1Latest.safety,
          city2: city2Latest.safety,
          difference: city1Latest.safety - city2Latest.safety,
          winner: city1Latest.safety > city2Latest.safety ? 1 : 2,
        },
        transport: {
          city1: city1Latest.transport,
          city2: city2Latest.transport,
          difference: city1Latest.transport - city2Latest.transport,
          winner: city1Latest.transport > city2Latest.transport ? 1 : 2,
        },
      },
    }
  }

  // Get metrics statistics for a city
  static async getStatistics(cityId, days = 30) {
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - days)

    const [stats] = await query(
      `SELECT 
        AVG(aqi) as avg_aqi,
        MIN(aqi) as min_aqi,
        MAX(aqi) as max_aqi,
        AVG(traffic) as avg_traffic,
        MIN(traffic) as min_traffic,
        MAX(traffic) as max_traffic,
        AVG(safety) as avg_safety,
        MIN(safety) as min_safety,
        MAX(safety) as max_safety,
        AVG(transport) as avg_transport,
        COUNT(*) as total_records
       FROM city_metrics 
       WHERE city_id = ? AND created_at >= ?`,
      [cityId, startDate.toISOString().split('T')[0]]
    )

    return stats
  }
}

module.exports = Metric


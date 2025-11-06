const { query, getConnection } = require('../config/database')

class City {
  // Get all cities with optional pagination
  static async getAll(page = 1, limit = 10, search = '') {
    const offset = (page - 1) * limit
    let sql = 'SELECT * FROM cities'
    const params = []

    if (search) {
      sql += ' WHERE name LIKE ?'
      params.push(`%${search}%`)
    }

    sql += ' ORDER BY name ASC LIMIT ? OFFSET ?'
    params.push(limit, offset)

    const cities = await query(sql, params)

    // Get total count
    let countSql = 'SELECT COUNT(*) as total FROM cities'
    const countParams = []
    if (search) {
      countSql += ' WHERE name LIKE ?'
      countParams.push(`%${search}%`)
    }
    const [countResult] = await query(countSql, countParams)
    const total = countResult.total

    return {
      data: cities,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    }
  }

  // Get city by ID
  static async getById(id) {
    const results = await query('SELECT * FROM cities WHERE id = ?', [id])
    return results.length > 0 ? results[0] : null
  }

  // Get city by name
  static async getByName(name) {
    const results = await query('SELECT * FROM cities WHERE name = ?', [name])
    return results.length > 0 ? results[0] : null
  }

  // Add new city
  static async create(data) {
    const { name, latitude, longitude, population, area_km2, established_year } = data

    const result = await query(
      `INSERT INTO cities (name, latitude, longitude, population, area_km2, established_year, created_at) 
       VALUES (?, ?, ?, ?, ?, ?, NOW())`,
      [name, latitude, longitude, population || null, area_km2 || null, established_year || null]
    )

    return await this.getById(result.insertId)
  }

  // Update city
  static async update(id, data) {
    const allowedFields = ['name', 'latitude', 'longitude', 'population', 'area_km2', 'established_year']
    const updates = []
    const values = []

    for (const field of allowedFields) {
      if (data[field] !== undefined) {
        updates.push(`${field} = ?`)
        values.push(data[field])
      }
    }

    if (updates.length === 0) {
      throw new Error('No valid fields to update')
    }

    updates.push('updated_at = NOW()')
    values.push(id)

    await query(
      `UPDATE cities SET ${updates.join(', ')} WHERE id = ?`,
      values
    )

    return await this.getById(id)
  }

  // Delete city
  static async delete(id) {
    const result = await query('DELETE FROM cities WHERE id = ?', [id])
    return result.affectedRows > 0
  }

  // Get cities with latest metrics
  static async getAllWithMetrics(page = 1, limit = 10) {
    const offset = (page - 1) * limit

    const sql = `
      SELECT 
        c.*,
        cm.aqi,
        cm.traffic,
        cm.safety,
        cm.transport,
        cm.population_density,
        cm.created_at as last_updated
      FROM cities c
      LEFT JOIN (
        SELECT 
          city_id,
          aqi,
          traffic,
          safety,
          transport,
          population_density,
          created_at,
          ROW_NUMBER() OVER (PARTITION BY city_id ORDER BY created_at DESC) as rn
        FROM city_metrics
      ) cm ON c.id = cm.city_id AND cm.rn = 1
      ORDER BY c.name ASC
      LIMIT ? OFFSET ?
    `

    const cities = await query(sql, [limit, offset])

    // Get total count
    const [countResult] = await query('SELECT COUNT(*) as total FROM cities')
    const total = countResult.total

    return {
      data: cities,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    }
  }
}

module.exports = City


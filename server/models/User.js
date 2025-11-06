const bcrypt = require('bcryptjs')
const { query } = require('../config/database')

class User {
  // Get user by ID
  static async getById(id) {
    const results = await query(
      'SELECT id, email, full_name, role, assigned_cities, created_at, updated_at FROM users WHERE id = ?',
      [id]
    )
    return results.length > 0 ? results[0] : null
  }

  // Get user by email
  static async getByEmail(email) {
    const results = await query('SELECT * FROM users WHERE email = ?', [email])
    return results.length > 0 ? results[0] : null
  }

  // Create new user
  static async create(data) {
    const { email, password, full_name, role = 'user', assigned_cities = null } = data

    // Hash password
    const salt = await bcrypt.genSalt(10)
    const password_hash = await bcrypt.hash(password, salt)

    const result = await query(
      `INSERT INTO users (email, password_hash, full_name, role, assigned_cities, created_at) 
       VALUES (?, ?, ?, ?, ?, NOW())`,
      [email, password_hash, full_name, role, assigned_cities]
    )

    return await this.getById(result.insertId)
  }

  // Update user
  static async update(id, data) {
    const allowedFields = ['full_name', 'role', 'assigned_cities']
    const updates = []
    const values = []

    for (const field of allowedFields) {
      if (data[field] !== undefined) {
        updates.push(`${field} = ?`)
        values.push(data[field])
      }
    }

    // Handle password update separately
    if (data.password) {
      const salt = await bcrypt.genSalt(10)
      const password_hash = await bcrypt.hash(data.password, salt)
      updates.push('password_hash = ?')
      values.push(password_hash)
    }

    if (updates.length === 0) {
      throw new Error('No valid fields to update')
    }

    updates.push('updated_at = NOW()')
    values.push(id)

    await query(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`, values)

    return await this.getById(id)
  }

  // Update user preferences
  static async updatePreferences(id, preferences) {
    // Store preferences as JSON string in assigned_cities or create separate preferences column
    // For now, we'll use a JSON column if it exists, otherwise store in assigned_cities
    const preferencesJson = JSON.stringify(preferences)

    await query(
      'UPDATE users SET assigned_cities = ?, updated_at = NOW() WHERE id = ?',
      [preferencesJson, id]
    )

    return await this.getById(id)
  }

  // Verify password
  static async verifyPassword(user, password) {
    return await bcrypt.compare(password, user.password_hash)
  }

  // Get user preferences
  static async getPreferences(id) {
    const user = await this.getById(id)
    if (!user || !user.assigned_cities) {
      return null
    }

    try {
      return JSON.parse(user.assigned_cities)
    } catch (error) {
      return null
    }
  }

  // Get all users (admin only)
  static async getAll(page = 1, limit = 10) {
    const offset = (page - 1) * limit

    const users = await query(
      `SELECT id, email, full_name, role, assigned_cities, created_at, updated_at 
       FROM users 
       ORDER BY created_at DESC 
       LIMIT ? OFFSET ?`,
      [limit, offset]
    )

    // Get total count
    const [countResult] = await query('SELECT COUNT(*) as total FROM users')
    const total = countResult.total

    return {
      data: users,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    }
  }
}

module.exports = User


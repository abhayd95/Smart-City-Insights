const City = require('../models/City')

// @desc    Get all cities
// @route   GET /api/cities
// @access  Public
const getAllCities = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 10
    const search = req.query.search || ''

    const result = await City.getAll(page, limit, search)

    res.status(200).json({
      success: true,
      ...result,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get city by ID
// @route   GET /api/cities/:id
// @access  Public
const getCityById = async (req, res, next) => {
  try {
    const { id } = req.params

    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'Valid city ID is required',
      })
    }

    const city = await City.getById(id)

    if (!city) {
      return res.status(404).json({
        success: false,
        error: 'City not found',
      })
    }

    res.status(200).json({
      success: true,
      data: city,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Add new city
// @route   POST /api/cities
// @access  Private/Admin
const addCity = async (req, res, next) => {
  try {
    const { name, latitude, longitude, population, area_km2, established_year } = req.body

    // Validation
    if (!name || !latitude || !longitude) {
      return res.status(400).json({
        success: false,
        error: 'Name, latitude, and longitude are required',
      })
    }

    // Validate coordinates
    if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
      return res.status(400).json({
        success: false,
        error: 'Invalid coordinates',
      })
    }

    // Check if city already exists
    const existingCity = await City.getByName(name)
    if (existingCity) {
      return res.status(400).json({
        success: false,
        error: 'City with this name already exists',
      })
    }

    const city = await City.create({
      name,
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude),
      population: population ? parseInt(population) : null,
      area_km2: area_km2 ? parseFloat(area_km2) : null,
      established_year: established_year ? parseInt(established_year) : null,
    })

    res.status(201).json({
      success: true,
      message: 'City created successfully',
      data: city,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Update city
// @route   PUT /api/cities/:id
// @access  Private/Admin
const updateCity = async (req, res, next) => {
  try {
    const { id } = req.params
    const updateData = req.body

    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'Valid city ID is required',
      })
    }

    // Check if city exists
    const existingCity = await City.getById(id)
    if (!existingCity) {
      return res.status(404).json({
        success: false,
        error: 'City not found',
      })
    }

    // Validate coordinates if provided
    if (updateData.latitude !== undefined) {
      if (updateData.latitude < -90 || updateData.latitude > 90) {
        return res.status(400).json({
          success: false,
          error: 'Invalid latitude',
        })
      }
    }

    if (updateData.longitude !== undefined) {
      if (updateData.longitude < -180 || updateData.longitude > 180) {
        return res.status(400).json({
          success: false,
          error: 'Invalid longitude',
        })
      }
    }

    const city = await City.update(id, updateData)

    res.status(200).json({
      success: true,
      message: 'City updated successfully',
      data: city,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Delete city
// @route   DELETE /api/cities/:id
// @access  Private/Admin
const deleteCity = async (req, res, next) => {
  try {
    const { id } = req.params

    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'Valid city ID is required',
      })
    }

    // Check if city exists
    const existingCity = await City.getById(id)
    if (!existingCity) {
      return res.status(404).json({
        success: false,
        error: 'City not found',
      })
    }

    const deleted = await City.delete(id)

    if (!deleted) {
      return res.status(500).json({
        success: false,
        error: 'Failed to delete city',
      })
    }

    res.status(200).json({
      success: true,
      message: 'City deleted successfully',
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get cities with latest metrics
// @route   GET /api/cities/with-metrics
// @access  Public
const getCitiesWithMetrics = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 10

    const result = await City.getAllWithMetrics(page, limit)

    res.status(200).json({
      success: true,
      ...result,
    })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  getAllCities,
  getCityById,
  addCity,
  updateCity,
  deleteCity,
  getCitiesWithMetrics,
}


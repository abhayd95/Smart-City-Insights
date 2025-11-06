const City = require('../models/City')
const Metric = require('../models/Metric')
const Analytics = require('../models/Analytics')

// @desc    Get dashboard data for a city
// @route   GET /api/public/dashboard/:cityId
// @access  Public
const getDashboardData = async (req, res, next) => {
  try {
    const { cityId } = req.params

    if (!cityId || isNaN(cityId)) {
      return res.status(400).json({
        success: false,
        error: 'Valid city ID is required',
      })
    }

    // Get city information
    const city = await City.getById(cityId)
    if (!city) {
      return res.status(404).json({
        success: false,
        error: 'City not found',
      })
    }

    // Get latest metrics
    const latestMetrics = await Metric.getLatest(cityId)

    // Get statistics for last 30 days
    const statistics = await Metric.getStatistics(cityId, 30)

    // Get trend analysis
    const trends = await Analytics.getTrendAnalysis(cityId)

    res.status(200).json({
      success: true,
      data: {
        city: {
          id: city.id,
          name: city.name,
          latitude: city.latitude,
          longitude: city.longitude,
          population: city.population,
          area_km2: city.area_km2,
        },
        metrics: latestMetrics || null,
        statistics,
        trends,
        last_updated: latestMetrics ? latestMetrics.created_at : null,
      },
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get public insights for a city
// @route   GET /api/public/insights/:cityId
// @access  Public
const getPublicInsights = async (req, res, next) => {
  try {
    const { cityId } = req.params

    if (!cityId || isNaN(cityId)) {
      return res.status(400).json({
        success: false,
        error: 'Valid city ID is required',
      })
    }

    // Get city information
    const city = await City.getById(cityId)
    if (!city) {
      return res.status(404).json({
        success: false,
        error: 'City not found',
      })
    }

    // Get latest metrics
    const latestMetrics = await Metric.getLatest(cityId)

    // Get trend analysis
    const trends = await Analytics.getTrendAnalysis(cityId)

    // Get recommendations
    const recommendations = await Analytics.getRecommendations(cityId)

    // Get weekly averages for key metrics
    const weeklyAqi = await Analytics.calculateWeeklyAverage(cityId, 'aqi')
    const weeklyTraffic = await Analytics.calculateWeeklyAverage(cityId, 'traffic')
    const weeklySafety = await Analytics.calculateWeeklyAverage(cityId, 'safety')

    // Build insights array
    const insights = []

    // Air Quality Insight
    if (latestMetrics && latestMetrics.aqi) {
      const aqiTrend = trends.aqi
      insights.push({
        id: 1,
        title: 'Air Quality Trend',
        icon: 'air',
        value: latestMetrics.aqi,
        status: latestMetrics.aqi <= 50 ? 'good' : latestMetrics.aqi <= 100 ? 'moderate' : 'poor',
        statusText:
          latestMetrics.aqi <= 50
            ? 'Good'
            : latestMetrics.aqi <= 100
            ? 'Moderate'
            : 'Unhealthy',
        description: aqiTrend
          ? `AQI has ${aqiTrend.trend === 'increasing' ? 'increased' : 'decreased'} by ${Math.abs(aqiTrend.change).toFixed(1)}% compared to last week`
          : 'AQI data available',
        trend: aqiTrend?.trend || 'stable',
        weekly_avg: weeklyAqi.weekly_avg,
      })
    }

    // Traffic Pattern Insight
    if (latestMetrics && latestMetrics.traffic) {
      const trafficTrend = trends.traffic
      insights.push({
        id: 2,
        title: 'Traffic Pattern',
        icon: 'traffic',
        value: `${latestMetrics.traffic}%`,
        status: latestMetrics.traffic < 40 ? 'good' : latestMetrics.traffic < 70 ? 'moderate' : 'poor',
        statusText:
          latestMetrics.traffic < 40
            ? 'Low'
            : latestMetrics.traffic < 70
            ? 'Moderate'
            : 'High',
        description: trafficTrend
          ? `Traffic congestion is ${trafficTrend.trend === 'increasing' ? 'increasing' : 'decreasing'}`
          : 'Traffic data available',
        trend: trafficTrend?.trend || 'stable',
        weekly_avg: weeklyTraffic.weekly_avg,
      })
    }

    // Safety Statistics Insight
    if (latestMetrics && latestMetrics.safety) {
      const safetyTrend = trends.safety
      insights.push({
        id: 3,
        title: 'Safety Statistics',
        icon: 'safety',
        value: `${latestMetrics.safety}/100`,
        status: latestMetrics.safety >= 80 ? 'good' : latestMetrics.safety >= 60 ? 'moderate' : 'poor',
        statusText:
          latestMetrics.safety >= 80
            ? 'Excellent'
            : latestMetrics.safety >= 60
            ? 'Good'
            : 'Needs Improvement',
        description: safetyTrend
          ? `Safety score is ${safetyTrend.trend === 'improving' ? 'improving' : 'declining'}`
          : 'Safety data available',
        trend: safetyTrend?.trend || 'stable',
        weekly_avg: weeklySafety.weekly_avg,
      })
    }

    // Best Time to Travel Insight
    if (weeklyTraffic && weeklyTraffic.weekly_avg) {
      insights.push({
        id: 4,
        title: 'Best Time to Travel',
        icon: 'time',
        value: '10 AM - 2 PM',
        status: 'optimal',
        statusText: 'Optimal',
        description: 'Lowest traffic congestion during midday hours',
        trend: 'stable',
      })
    }

    // Recommendations Insight
    if (recommendations && recommendations.recommendations) {
      insights.push({
        id: 5,
        title: 'Recommendations',
        icon: 'recommendations',
        value: `${recommendations.recommendations.length} Tips`,
        status: 'info',
        statusText: 'AI Generated',
        description: recommendations.recommendations
          .slice(0, 3)
          .map((r) => r.recommendation)
          .join(' '),
        recommendations: recommendations.recommendations,
      })
    }

    res.status(200).json({
      success: true,
      data: {
        city: {
          id: city.id,
          name: city.name,
        },
        insights,
        trends,
        recommendations: recommendations.recommendations || [],
        generated_at: new Date().toISOString(),
      },
    })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  getDashboardData,
  getPublicInsights,
}


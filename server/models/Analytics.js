const { query } = require('../config/database')

class Analytics {
  // Calculate weekly average for a metric
  static async calculateWeeklyAverage(cityId, metric) {
    const validMetrics = ['aqi', 'traffic', 'safety', 'transport', 'pm25', 'pm10']
    
    if (!validMetrics.includes(metric)) {
      throw new Error('Invalid metric name')
    }

    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

    const [result] = await query(
      `SELECT 
        AVG(${metric}) as weekly_avg,
        MIN(${metric}) as weekly_min,
        MAX(${metric}) as weekly_max,
        COUNT(*) as data_points
       FROM city_metrics 
       WHERE city_id = ? AND created_at >= ? AND ${metric} IS NOT NULL`,
      [cityId, sevenDaysAgo.toISOString().split('T')[0]]
    )

    return {
      metric,
      weekly_avg: result.weekly_avg ? parseFloat(result.weekly_avg.toFixed(2)) : null,
      weekly_min: result.weekly_min ? parseFloat(result.weekly_min) : null,
      weekly_max: result.weekly_max ? parseFloat(result.weekly_max) : null,
      data_points: result.data_points,
      period: '7 days',
    }
  }

  // Calculate monthly average for a metric
  static async calculateMonthlyAverage(cityId, metric) {
    const validMetrics = ['aqi', 'traffic', 'safety', 'transport', 'pm25', 'pm10']
    
    if (!validMetrics.includes(metric)) {
      throw new Error('Invalid metric name')
    }

    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const [result] = await query(
      `SELECT 
        AVG(${metric}) as monthly_avg,
        MIN(${metric}) as monthly_min,
        MAX(${metric}) as monthly_max,
        COUNT(*) as data_points
       FROM city_metrics 
       WHERE city_id = ? AND created_at >= ? AND ${metric} IS NOT NULL`,
      [cityId, thirtyDaysAgo.toISOString().split('T')[0]]
    )

    return {
      metric,
      monthly_avg: result.monthly_avg ? parseFloat(result.monthly_avg.toFixed(2)) : null,
      monthly_min: result.monthly_min ? parseFloat(result.monthly_min) : null,
      monthly_max: result.monthly_max ? parseFloat(result.monthly_max) : null,
      data_points: result.data_points,
      period: '30 days',
    }
  }

  // Get trend analysis for a city
  static async getTrendAnalysis(cityId) {
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

    // Get averages for last 7 days and previous 7 days
    const [recentWeek] = await query(
      `SELECT 
        AVG(aqi) as avg_aqi,
        AVG(traffic) as avg_traffic,
        AVG(safety) as avg_safety,
        AVG(transport) as avg_transport
       FROM city_metrics 
       WHERE city_id = ? AND created_at >= ?`,
      [cityId, sevenDaysAgo.toISOString().split('T')[0]]
    )

    const [previousWeek] = await query(
      `SELECT 
        AVG(aqi) as avg_aqi,
        AVG(traffic) as avg_traffic,
        AVG(safety) as avg_safety,
        AVG(transport) as avg_transport
       FROM city_metrics 
       WHERE city_id = ? 
         AND created_at >= ? 
         AND created_at < ?`,
      [
        cityId,
        new Date(sevenDaysAgo.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        sevenDaysAgo.toISOString().split('T')[0],
      ]
    )

    const calculateTrend = (recent, previous) => {
      if (!recent || !previous) return null
      const change = ((recent - previous) / previous) * 100
      return {
        current: parseFloat(recent.toFixed(2)),
        previous: parseFloat(previous.toFixed(2)),
        change: parseFloat(change.toFixed(2)),
        trend: change > 0 ? 'increasing' : change < 0 ? 'decreasing' : 'stable',
      }
    }

    return {
      aqi: calculateTrend(recentWeek.avg_aqi, previousWeek.avg_aqi),
      traffic: calculateTrend(recentWeek.avg_traffic, previousWeek.avg_traffic),
      safety: calculateTrend(recentWeek.avg_safety, previousWeek.avg_safety),
      transport: calculateTrend(recentWeek.avg_transport, previousWeek.avg_transport),
    }
  }

  // Generate AI recommendations based on data
  static async getRecommendations(cityId) {
    const trends = await this.getTrendAnalysis(cityId)
    const latest = await query(
      'SELECT * FROM city_metrics WHERE city_id = ? ORDER BY created_at DESC LIMIT 1',
      [cityId]
    )

    if (latest.length === 0) {
      return {
        recommendations: [],
        message: 'No data available for recommendations',
      }
    }

    const current = latest[0]
    const recommendations = []

    // AQI recommendations
    if (current.aqi && current.aqi > 100) {
      recommendations.push({
        category: 'Air Quality',
        priority: 'high',
        issue: `High AQI (${current.aqi})`,
        recommendation: 'Limit outdoor activities, especially for sensitive groups. Consider using air purifiers indoors.',
        action: 'Monitor AQI levels and avoid outdoor exercise during peak pollution hours.',
      })
    }

    if (trends.aqi && trends.aqi.trend === 'increasing' && trends.aqi.change > 10) {
      recommendations.push({
        category: 'Air Quality',
        priority: 'medium',
        issue: `AQI increasing by ${trends.aqi.change.toFixed(1)}%`,
        recommendation: 'Air quality is worsening. Consider reducing vehicle usage and industrial activities.',
        action: 'Promote public transport and carpooling to reduce emissions.',
      })
    }

    // Traffic recommendations
    if (current.traffic && current.traffic > 70) {
      recommendations.push({
        category: 'Traffic',
        priority: 'high',
        issue: `High traffic congestion (${current.traffic}%)`,
        recommendation: 'Traffic congestion is high. Consider alternative routes or travel times.',
        action: 'Use public transport or plan travel during off-peak hours (10 AM - 2 PM).',
      })
    }

    // Safety recommendations
    if (current.safety && current.safety < 60) {
      recommendations.push({
        category: 'Safety',
        priority: 'high',
        issue: `Low safety score (${current.safety}/100)`,
        recommendation: 'Safety concerns detected. Increase police presence and surveillance.',
        action: 'Report incidents promptly and avoid isolated areas during late hours.',
      })
    }

    if (trends.safety && trends.safety.trend === 'decreasing') {
      recommendations.push({
        category: 'Safety',
        priority: 'medium',
        issue: `Safety score decreasing`,
        recommendation: 'Safety metrics are declining. Review security measures and emergency response protocols.',
        action: 'Enhance street lighting and increase community patrols.',
      })
    }

    // Transport recommendations
    if (current.transport && current.transport < 40) {
      recommendations.push({
        category: 'Public Transport',
        priority: 'medium',
        issue: `Low public transport usage (${current.transport}%)`,
        recommendation: 'Public transport usage is low. Improve accessibility and frequency of services.',
        action: 'Promote public transport benefits and offer incentives for usage.',
      })
    }

    // General recommendations
    if (recommendations.length === 0) {
      recommendations.push({
        category: 'General',
        priority: 'low',
        issue: 'All metrics within acceptable ranges',
        recommendation: 'City metrics are stable. Continue monitoring and maintain current practices.',
        action: 'Keep up the good work!',
      })
    }

    return {
      city_id: cityId,
      current_metrics: {
        aqi: current.aqi,
        traffic: current.traffic,
        safety: current.safety,
        transport: current.transport,
      },
      trends,
      recommendations,
      generated_at: new Date().toISOString(),
    }
  }

  // Store analytics data
  static async store(cityId, metricName, weeklyAvg, monthlyAvg, trend) {
    const result = await query(
      `INSERT INTO analytics (city_id, metric_name, weekly_avg, monthly_avg, trend, created_at) 
       VALUES (?, ?, ?, ?, ?, NOW())
       ON DUPLICATE KEY UPDATE 
         weekly_avg = VALUES(weekly_avg),
         monthly_avg = VALUES(monthly_avg),
         trend = VALUES(trend),
         updated_at = NOW()`,
      [cityId, metricName, weeklyAvg, monthlyAvg, trend]
    )

    return result
  }

  // Get stored analytics
  static async getStored(cityId) {
    const results = await query(
      'SELECT * FROM analytics WHERE city_id = ? ORDER BY created_at DESC',
      [cityId]
    )
    return results
  }
}

module.exports = Analytics


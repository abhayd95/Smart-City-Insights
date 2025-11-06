-- =====================================================
-- Smart City Insights - Useful SELECT Queries
-- =====================================================

USE smart_city_db;

-- =====================================================
-- 1. CITY QUERIES
-- =====================================================

-- Get all cities with latest metrics
SELECT 
    c.id,
    c.name,
    c.latitude,
    c.longitude,
    c.population,
    cm.aqi,
    cm.traffic_congestion,
    cm.safety_incidents,
    cm.public_transport_usage,
    cm.measurement_date,
    cm.measurement_time
FROM cities c
LEFT JOIN (
    SELECT 
        city_id,
        aqi,
        traffic_congestion,
        safety_incidents,
        public_transport_usage,
        measurement_date,
        measurement_time,
        ROW_NUMBER() OVER (PARTITION BY city_id ORDER BY measurement_date DESC, measurement_time DESC) as rn
    FROM city_metrics
) cm ON c.id = cm.city_id AND cm.rn = 1
ORDER BY c.name;

-- Get city by name with latest metrics
SELECT 
    c.*,
    cm.aqi,
    cm.traffic_congestion,
    cm.safety_incidents,
    cm.public_transport_usage,
    cm.measurement_date as last_measurement_date
FROM cities c
LEFT JOIN city_metrics cm ON c.id = cm.city_id
WHERE c.name = 'Delhi'
ORDER BY cm.measurement_date DESC, cm.measurement_time DESC
LIMIT 1;

-- =====================================================
-- 2. METRICS QUERIES
-- =====================================================

-- Get metrics for a city in date range
SELECT 
    cm.*,
    c.name as city_name
FROM city_metrics cm
JOIN cities c ON cm.city_id = c.id
WHERE cm.city_id = 2
    AND cm.measurement_date BETWEEN DATE_SUB(CURDATE(), INTERVAL 7 DAY) AND CURDATE()
ORDER BY cm.measurement_date DESC, cm.measurement_time DESC;

-- Get latest metrics for a city
SELECT 
    cm.*,
    c.name as city_name
FROM city_metrics cm
JOIN cities c ON cm.city_id = c.id
WHERE cm.city_id = 2
ORDER BY cm.measurement_date DESC, cm.measurement_time DESC
LIMIT 1;

-- Get average metrics for last 7 days
SELECT 
    c.name,
    AVG(cm.aqi) as avg_aqi,
    AVG(cm.traffic_congestion) as avg_traffic,
    AVG(cm.safety_incidents) as avg_safety_incidents,
    AVG(cm.public_transport_usage) as avg_transport,
    COUNT(*) as measurements
FROM city_metrics cm
JOIN cities c ON cm.city_id = c.id
WHERE cm.measurement_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
GROUP BY cm.city_id, c.name
ORDER BY avg_aqi DESC;

-- Get hourly average traffic for a city
SELECT 
    HOUR(measurement_time) as hour,
    AVG(traffic_congestion) as avg_traffic,
    COUNT(*) as measurements
FROM city_metrics
WHERE city_id = 2
    AND measurement_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
GROUP BY HOUR(measurement_time)
ORDER BY hour;

-- =====================================================
-- 3. COMPARISON QUERIES
-- =====================================================

-- Compare two cities
SELECT 
    c1.name as city1_name,
    cm1.aqi as city1_aqi,
    cm1.traffic_congestion as city1_traffic,
    cm1.safety_incidents as city1_safety,
    c2.name as city2_name,
    cm2.aqi as city2_aqi,
    cm2.traffic_congestion as city2_traffic,
    cm2.safety_incidents as city2_safety,
    (cm1.aqi - cm2.aqi) as aqi_difference,
    (cm1.traffic_congestion - cm2.traffic_congestion) as traffic_difference,
    (cm2.safety_incidents - cm1.safety_incidents) as safety_difference
FROM cities c1
JOIN city_metrics cm1 ON c1.id = cm1.city_id
JOIN cities c2 ON c2.id = 2
JOIN city_metrics cm2 ON c2.id = cm2.city_id
WHERE c1.id = 1
    AND cm1.measurement_date = (SELECT MAX(measurement_date) FROM city_metrics WHERE city_id = 1)
    AND cm2.measurement_date = (SELECT MAX(measurement_date) FROM city_metrics WHERE city_id = 2)
    AND cm1.measurement_time = (SELECT MAX(measurement_time) FROM city_metrics WHERE city_id = 1 AND measurement_date = cm1.measurement_date)
    AND cm2.measurement_time = (SELECT MAX(measurement_time) FROM city_metrics WHERE city_id = 2 AND measurement_date = cm2.measurement_date)
LIMIT 1;

-- Compare all cities by AQI
SELECT 
    c.name,
    AVG(cm.aqi) as avg_aqi,
    MIN(cm.aqi) as min_aqi,
    MAX(cm.aqi) as max_aqi,
    COUNT(*) as measurements
FROM cities c
JOIN city_metrics cm ON c.id = cm.city_id
WHERE cm.measurement_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
GROUP BY c.id, c.name
ORDER BY avg_aqi DESC;

-- =====================================================
-- 4. ANALYTICS QUERIES
-- =====================================================

-- Get analytics summary for all cities
SELECT 
    c.name,
    a.metric_name,
    a.weekly_avg,
    a.monthly_avg,
    a.trend,
    a.calculated_date
FROM analytics a
JOIN cities c ON a.city_id = c.id
WHERE a.calculated_date = CURDATE()
ORDER BY c.name, a.metric_name;

-- Get cities with improving trends
SELECT 
    c.name,
    COUNT(CASE WHEN a.trend = 'improving' THEN 1 END) as improving_metrics,
    COUNT(CASE WHEN a.trend = 'worsening' THEN 1 END) as worsening_metrics,
    COUNT(CASE WHEN a.trend = 'stable' THEN 1 END) as stable_metrics,
    COUNT(*) as total_metrics
FROM cities c
JOIN analytics a ON c.id = a.city_id
WHERE a.calculated_date = CURDATE()
GROUP BY c.id, c.name
ORDER BY improving_metrics DESC;

-- Get trend analysis for a specific city
SELECT 
    metric_name,
    weekly_avg,
    monthly_avg,
    trend,
    calculated_date
FROM analytics
WHERE city_id = 2
    AND calculated_date = CURDATE()
ORDER BY metric_name;

-- =====================================================
-- 5. STATISTICS QUERIES
-- =====================================================

-- Get daily metrics summary
SELECT 
    DATE(measurement_date) as date,
    c.name as city_name,
    AVG(aqi) as avg_aqi,
    AVG(traffic_congestion) as avg_traffic,
    SUM(safety_incidents) as total_incidents,
    AVG(public_transport_usage) as avg_transport,
    COUNT(*) as measurements
FROM city_metrics cm
JOIN cities c ON cm.city_id = c.id
WHERE cm.measurement_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
GROUP BY DATE(measurement_date), cm.city_id, c.name
ORDER BY date DESC, city_name;

-- Get top 5 cities by AQI (worst)
SELECT 
    c.name,
    AVG(cm.aqi) as avg_aqi,
    MAX(cm.aqi) as max_aqi,
    MIN(cm.aqi) as min_aqi,
    COUNT(*) as measurements
FROM cities c
JOIN city_metrics cm ON c.id = cm.city_id
WHERE cm.measurement_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
GROUP BY c.id, c.name
ORDER BY avg_aqi DESC
LIMIT 5;

-- Get top 5 cities by traffic congestion
SELECT 
    c.name,
    AVG(cm.traffic_congestion) as avg_traffic,
    MAX(cm.traffic_congestion) as max_traffic,
    COUNT(*) as measurements
FROM cities c
JOIN city_metrics cm ON c.id = cm.city_id
WHERE cm.measurement_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
GROUP BY c.id, c.name
ORDER BY avg_traffic DESC
LIMIT 5;

-- Get cities with best safety scores
SELECT 
    c.name,
    AVG(cm.safety_incidents) as avg_incidents,
    SUM(cm.safety_incidents) as total_incidents,
    COUNT(*) as measurements
FROM cities c
JOIN city_metrics cm ON c.id = cm.city_id
WHERE cm.measurement_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
GROUP BY c.id, c.name
ORDER BY avg_incidents ASC
LIMIT 5;

-- =====================================================
-- 6. USER ACTIVITY QUERIES
-- =====================================================

-- Get user activity logs
SELECT 
    u.email,
    u.full_name,
    u.role,
    l.action,
    l.timestamp,
    l.ip_address
FROM logs l
LEFT JOIN users u ON l.user_id = u.id
ORDER BY l.timestamp DESC
LIMIT 100;

-- Get user login history
SELECT 
    u.email,
    u.full_name,
    u.last_login,
    COUNT(l.id) as total_actions
FROM users u
LEFT JOIN logs l ON u.id = l.user_id
GROUP BY u.id, u.email, u.full_name, u.last_login
ORDER BY u.last_login DESC;

-- =====================================================
-- 7. TIME-BASED QUERIES
-- =====================================================

-- Get metrics by hour of day
SELECT 
    HOUR(measurement_time) as hour,
    AVG(aqi) as avg_aqi,
    AVG(traffic_congestion) as avg_traffic,
    COUNT(*) as measurements
FROM city_metrics
WHERE city_id = 2
    AND measurement_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
GROUP BY HOUR(measurement_time)
ORDER BY hour;

-- Get weekly trends
SELECT 
    WEEK(measurement_date) as week_number,
    YEAR(measurement_date) as year,
    AVG(aqi) as avg_aqi,
    AVG(traffic_congestion) as avg_traffic,
    COUNT(*) as measurements
FROM city_metrics
WHERE city_id = 2
    AND measurement_date >= DATE_SUB(CURDATE(), INTERVAL 12 WEEK)
GROUP BY WEEK(measurement_date), YEAR(measurement_date)
ORDER BY year DESC, week_number DESC;

-- =====================================================
-- 8. AGGREGATION QUERIES
-- =====================================================

-- Get comprehensive city statistics
SELECT 
    c.name,
    COUNT(DISTINCT cm.measurement_date) as days_with_data,
    COUNT(cm.id) as total_measurements,
    AVG(cm.aqi) as avg_aqi,
    MIN(cm.aqi) as min_aqi,
    MAX(cm.aqi) as max_aqi,
    AVG(cm.traffic_congestion) as avg_traffic,
    AVG(cm.safety_incidents) as avg_safety_incidents,
    AVG(cm.public_transport_usage) as avg_transport,
    MAX(cm.measurement_date) as last_measurement
FROM cities c
LEFT JOIN city_metrics cm ON c.id = cm.city_id
GROUP BY c.id, c.name
ORDER BY c.name;

-- Get pollution levels by city
SELECT 
    c.name,
    AVG(cm.pm25) as avg_pm25,
    AVG(cm.pm10) as avg_pm10,
    AVG(cm.no2) as avg_no2,
    AVG(cm.aqi) as avg_aqi,
    COUNT(*) as measurements
FROM cities c
JOIN city_metrics cm ON c.id = cm.city_id
WHERE cm.measurement_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
GROUP BY c.id, c.name
ORDER BY avg_aqi DESC;

-- =====================================================
-- 9. VIEW USAGE EXAMPLES
-- =====================================================

-- Use the latest city metrics view
SELECT * FROM v_latest_city_metrics
ORDER BY aqi DESC;

-- Use the city statistics view
SELECT * FROM v_city_statistics
ORDER BY avg_aqi DESC;

-- =====================================================
-- 10. STORED PROCEDURE USAGE
-- =====================================================

-- Call stored procedure for latest metrics
-- CALL GetLatestCityMetrics(2);

-- Call stored procedure for metrics statistics
-- CALL GetCityMetricsStats(2, 30);

-- Call stored procedure for weekly average
-- CALL CalculateWeeklyAverage(2, 'aqi');

-- Call stored procedure for trend analysis
-- CALL GetTrendAnalysis(2);


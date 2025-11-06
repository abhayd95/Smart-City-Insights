-- =====================================================
-- Smart City Insights - Complete Database Schema
-- Database: smart_city_db
-- =====================================================

-- Create database
CREATE DATABASE IF NOT EXISTS smart_city_db;
USE smart_city_db;

-- =====================================================
-- 1. CITIES TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS cities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    population INT,
    area_km2 DECIMAL(10, 2),
    established_year INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT chk_latitude CHECK (latitude >= -90 AND latitude <= 90),
    CONSTRAINT chk_longitude CHECK (longitude >= -180 AND longitude <= 180),
    CONSTRAINT chk_population CHECK (population IS NULL OR population > 0),
    CONSTRAINT chk_established_year CHECK (established_year IS NULL OR (established_year >= 1000 AND established_year <= 2100))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Indexes for cities table
CREATE INDEX idx_cities_name ON cities(name);
CREATE INDEX idx_cities_location ON cities(latitude, longitude);

-- =====================================================
-- 2. METRICS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS city_metrics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    city_id INT NOT NULL,
    measurement_date DATE NOT NULL,
    measurement_time TIME,
    aqi INT,
    pm25 DECIMAL(6, 2),
    pm10 DECIMAL(6, 2),
    no2 DECIMAL(6, 2),
    traffic_congestion INT,
    avg_speed INT,
    safety_incidents INT,
    public_transport_usage INT,
    population_density DECIMAL(10, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign Key
    FOREIGN KEY (city_id) REFERENCES cities(id) ON DELETE CASCADE ON UPDATE CASCADE,
    
    -- Constraints
    CONSTRAINT chk_aqi CHECK (aqi IS NULL OR (aqi >= 0 AND aqi <= 500)),
    CONSTRAINT chk_pm25 CHECK (pm25 IS NULL OR pm25 >= 0),
    CONSTRAINT chk_pm10 CHECK (pm10 IS NULL OR pm10 >= 0),
    CONSTRAINT chk_no2 CHECK (no2 IS NULL OR no2 >= 0),
    CONSTRAINT chk_traffic_congestion CHECK (traffic_congestion IS NULL OR (traffic_congestion >= 0 AND traffic_congestion <= 100)),
    CONSTRAINT chk_avg_speed CHECK (avg_speed IS NULL OR avg_speed >= 0),
    CONSTRAINT chk_safety_incidents CHECK (safety_incidents IS NULL OR safety_incidents >= 0),
    CONSTRAINT chk_public_transport_usage CHECK (public_transport_usage IS NULL OR (public_transport_usage >= 0 AND public_transport_usage <= 100)),
    CONSTRAINT chk_population_density CHECK (population_density IS NULL OR population_density >= 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Indexes for metrics table
CREATE INDEX idx_metrics_city_id ON city_metrics(city_id);
CREATE INDEX idx_metrics_date ON city_metrics(measurement_date);
CREATE INDEX idx_metrics_city_date ON city_metrics(city_id, measurement_date);
CREATE INDEX idx_metrics_created_at ON city_metrics(created_at);

-- =====================================================
-- 3. USERS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100),
    role ENUM('admin', 'editor', 'viewer') DEFAULT 'viewer',
    assigned_cities VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    last_login DATETIME,
    
    -- Constraints
    CONSTRAINT chk_email_format CHECK (email REGEXP '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$')
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Indexes for users table
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_last_login ON users(last_login);

-- =====================================================
-- 4. ANALYTICS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS analytics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    city_id INT NOT NULL,
    metric_name VARCHAR(100) NOT NULL,
    weekly_avg DECIMAL(10, 2),
    monthly_avg DECIMAL(10, 2),
    trend VARCHAR(50) DEFAULT 'stable',
    calculated_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Foreign Key
    FOREIGN KEY (city_id) REFERENCES cities(id) ON DELETE CASCADE ON UPDATE CASCADE,
    
    -- Constraints
    CONSTRAINT chk_trend CHECK (trend IN ('improving', 'stable', 'worsening')),
    CONSTRAINT chk_metric_name CHECK (metric_name IN ('aqi', 'traffic', 'safety', 'transport', 'pm25', 'pm10', 'no2')),
    CONSTRAINT chk_weekly_avg CHECK (weekly_avg IS NULL OR weekly_avg >= 0),
    CONSTRAINT chk_monthly_avg CHECK (monthly_avg IS NULL OR monthly_avg >= 0),
    
    -- Unique constraint to prevent duplicate analytics for same city/metric/date
    UNIQUE KEY unique_city_metric_date (city_id, metric_name, calculated_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Indexes for analytics table
CREATE INDEX idx_analytics_city_id ON analytics(city_id);
CREATE INDEX idx_analytics_metric_name ON analytics(metric_name);
CREATE INDEX idx_analytics_calculated_date ON analytics(calculated_date);
CREATE INDEX idx_analytics_city_metric ON analytics(city_id, metric_name);

-- =====================================================
-- 5. LOGS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    action VARCHAR(200) NOT NULL,
    ip_address VARCHAR(45),
    user_agent VARCHAR(255),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign Key (nullable for system logs)
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL ON UPDATE CASCADE,
    
    -- Indexes
    INDEX idx_logs_user_id (user_id),
    INDEX idx_logs_timestamp (timestamp),
    INDEX idx_logs_action (action(50))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- SAMPLE DATA INSERTION
-- =====================================================

-- Insert sample cities
INSERT INTO cities (name, latitude, longitude, population, area_km2, established_year) VALUES
('Mumbai', 19.0760, 72.8777, 12442373, 603.4, 1507),
('Delhi', 28.6139, 77.2090, 11034555, 1484.0, 1911),
('Bangalore', 12.9716, 77.5946, 8443675, 709.5, 1537),
('Hyderabad', 17.3850, 78.4867, 6993262, 650.0, 1591),
('Chennai', 13.0827, 80.2707, 7088000, 426.0, 1639)
ON DUPLICATE KEY UPDATE name=name;

-- Insert sample metrics for Delhi (city_id = 2)
INSERT INTO city_metrics (city_id, measurement_date, measurement_time, aqi, pm25, pm10, no2, traffic_congestion, avg_speed, safety_incidents, public_transport_usage, population_density) VALUES
(2, CURDATE(), '08:00:00', 180, 95.5, 120.3, 45.2, 85, 25, 5, 65, 32000),
(2, CURDATE(), '12:00:00', 175, 92.0, 118.0, 42.8, 65, 35, 3, 70, 32000),
(2, CURDATE(), '18:00:00', 185, 98.2, 125.5, 48.1, 90, 20, 7, 60, 32000),
(2, DATE_SUB(CURDATE(), INTERVAL 1 DAY), '08:00:00', 175, 90.0, 115.0, 40.0, 80, 28, 4, 68, 31950),
(2, DATE_SUB(CURDATE(), INTERVAL 1 DAY), '12:00:00', 170, 88.5, 112.0, 38.5, 60, 38, 2, 72, 31950),
(2, DATE_SUB(CURDATE(), INTERVAL 2 DAY), '08:00:00', 190, 100.0, 130.0, 50.0, 88, 22, 6, 62, 31900),
(2, DATE_SUB(CURDATE(), INTERVAL 3 DAY), '08:00:00', 165, 85.0, 110.0, 35.0, 75, 30, 3, 70, 31850);

-- Insert sample metrics for Mumbai (city_id = 1)
INSERT INTO city_metrics (city_id, measurement_date, measurement_time, aqi, pm25, pm10, no2, traffic_congestion, avg_speed, safety_incidents, public_transport_usage, population_density) VALUES
(1, CURDATE(), '08:00:00', 145, 75.0, 95.0, 38.0, 90, 22, 8, 75, 28000),
(1, CURDATE(), '12:00:00', 140, 72.0, 92.0, 35.0, 70, 32, 5, 78, 28000),
(1, CURDATE(), '18:00:00', 150, 78.0, 98.0, 40.0, 95, 18, 10, 70, 28000),
(1, DATE_SUB(CURDATE(), INTERVAL 1 DAY), '08:00:00', 142, 73.5, 93.5, 36.5, 85, 25, 7, 76, 27950);

-- Insert sample metrics for Bangalore (city_id = 3)
INSERT INTO city_metrics (city_id, measurement_date, measurement_time, aqi, pm25, pm10, no2, traffic_congestion, avg_speed, safety_incidents, public_transport_usage, population_density) VALUES
(3, CURDATE(), '08:00:00', 95, 50.0, 65.0, 25.0, 65, 30, 2, 55, 15000),
(3, CURDATE(), '12:00:00', 90, 48.0, 62.0, 23.0, 55, 38, 1, 60, 15000),
(3, CURDATE(), '18:00:00', 100, 52.0, 68.0, 27.0, 70, 28, 3, 52, 15000),
(3, DATE_SUB(CURDATE(), INTERVAL 1 DAY), '08:00:00', 92, 49.0, 64.0, 24.0, 62, 32, 2, 57, 14950);

-- Insert sample users
INSERT INTO users (email, password_hash, full_name, role, assigned_cities, last_login) VALUES
('admin@smartcity.com', '$2a$10$rOzJqKqKqKqKqKqKqKqKqOqKqKqKqKqKqKqKqKqKqKqKqKqKqKqKqK', 'Admin User', 'admin', '1,2,3,4,5', NOW()),
('editor@smartcity.com', '$2a$10$rOzJqKqKqKqKqKqKqKqKqOqKqKqKqKqKqKqKqKqKqKqKqKqKqKqKqK', 'Editor User', 'editor', '2,3', DATE_SUB(NOW(), INTERVAL 2 DAY)),
('viewer@smartcity.com', '$2a$10$rOzJqKqKqKqKqKqKqKqKqOqKqKqKqKqKqKqKqKqKqKqKqKqKqKqKqK', 'Viewer User', 'viewer', NULL, DATE_SUB(NOW(), INTERVAL 5 DAY))
ON DUPLICATE KEY UPDATE email=email;

-- Insert sample analytics
INSERT INTO analytics (city_id, metric_name, weekly_avg, monthly_avg, trend, calculated_date) VALUES
(2, 'aqi', 175.5, 178.2, 'worsening', CURDATE()),
(2, 'traffic', 75.0, 73.5, 'stable', CURDATE()),
(2, 'safety', 72.0, 74.0, 'improving', CURDATE()),
(2, 'transport', 65.0, 66.5, 'improving', CURDATE()),
(1, 'aqi', 142.5, 145.0, 'stable', CURDATE()),
(1, 'traffic', 85.0, 82.0, 'worsening', CURDATE()),
(3, 'aqi', 94.0, 96.5, 'improving', CURDATE()),
(3, 'traffic', 62.5, 65.0, 'stable', CURDATE())
ON DUPLICATE KEY UPDATE weekly_avg=VALUES(weekly_avg), monthly_avg=VALUES(monthly_avg), trend=VALUES(trend);

-- Insert sample logs
INSERT INTO logs (user_id, action, ip_address, user_agent) VALUES
(1, 'User logged in', '192.168.1.100', 'Mozilla/5.0'),
(1, 'Created new city metric', '192.168.1.100', 'Mozilla/5.0'),
(2, 'Updated city information', '192.168.1.101', 'Mozilla/5.0'),
(3, 'Viewed dashboard', '192.168.1.102', 'Mozilla/5.0');

-- =====================================================
-- STORED PROCEDURES
-- =====================================================

DELIMITER //

-- Procedure: Get latest metrics for a city
CREATE PROCEDURE IF NOT EXISTS GetLatestCityMetrics(IN city_id_param INT)
BEGIN
    SELECT 
        cm.*,
        c.name as city_name
    FROM city_metrics cm
    JOIN cities c ON cm.city_id = c.id
    WHERE cm.city_id = city_id_param
    ORDER BY cm.measurement_date DESC, cm.measurement_time DESC
    LIMIT 1;
END //

-- Procedure: Get metrics statistics for a city
CREATE PROCEDURE IF NOT EXISTS GetCityMetricsStats(
    IN city_id_param INT,
    IN days_param INT
)
BEGIN
    SELECT 
        AVG(aqi) as avg_aqi,
        MIN(aqi) as min_aqi,
        MAX(aqi) as max_aqi,
        AVG(traffic_congestion) as avg_traffic,
        MIN(traffic_congestion) as min_traffic,
        MAX(traffic_congestion) as max_traffic,
        AVG(safety_incidents) as avg_safety_incidents,
        SUM(safety_incidents) as total_safety_incidents,
        AVG(public_transport_usage) as avg_transport,
        COUNT(*) as total_records
    FROM city_metrics
    WHERE city_id = city_id_param
        AND measurement_date >= DATE_SUB(CURDATE(), INTERVAL days_param DAY);
END //

-- Procedure: Calculate weekly average for a metric
CREATE PROCEDURE IF NOT EXISTS CalculateWeeklyAverage(
    IN city_id_param INT,
    IN metric_name_param VARCHAR(100)
)
BEGIN
    SET @sql = CONCAT(
        'SELECT AVG(', metric_name_param, ') as weekly_avg, ',
        'MIN(', metric_name_param, ') as weekly_min, ',
        'MAX(', metric_name_param, ') as weekly_max, ',
        'COUNT(*) as data_points ',
        'FROM city_metrics ',
        'WHERE city_id = ? AND measurement_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)'
    );
    
    PREPARE stmt FROM @sql;
    SET @city_id = city_id_param;
    EXECUTE stmt USING @city_id;
    DEALLOCATE PREPARE stmt;
END //

-- Procedure: Get trend analysis
CREATE PROCEDURE IF NOT EXISTS GetTrendAnalysis(IN city_id_param INT)
BEGIN
    SELECT 
        'aqi' as metric,
        (SELECT AVG(aqi) FROM city_metrics 
         WHERE city_id = city_id_param 
         AND measurement_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)) as recent_avg,
        (SELECT AVG(aqi) FROM city_metrics 
         WHERE city_id = city_id_param 
         AND measurement_date >= DATE_SUB(CURDATE(), INTERVAL 14 DAY)
         AND measurement_date < DATE_SUB(CURDATE(), INTERVAL 7 DAY)) as previous_avg
    UNION ALL
    SELECT 
        'traffic_congestion' as metric,
        (SELECT AVG(traffic_congestion) FROM city_metrics 
         WHERE city_id = city_id_param 
         AND measurement_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)) as recent_avg,
        (SELECT AVG(traffic_congestion) FROM city_metrics 
         WHERE city_id = city_id_param 
         AND measurement_date >= DATE_SUB(CURDATE(), INTERVAL 14 DAY)
         AND measurement_date < DATE_SUB(CURDATE(), INTERVAL 7 DAY)) as previous_avg;
END //

DELIMITER ;

-- =====================================================
-- USEFUL SELECT QUERIES
-- =====================================================

-- Query 1: Get all cities with latest metrics
-- SELECT 
--     c.id,
--     c.name,
--     c.latitude,
--     c.longitude,
--     c.population,
--     cm.aqi,
--     cm.traffic_congestion,
--     cm.safety_incidents,
--     cm.public_transport_usage,
--     cm.measurement_date,
--     cm.measurement_time
-- FROM cities c
-- LEFT JOIN (
--     SELECT 
--         city_id,
--         aqi,
--         traffic_congestion,
--         safety_incidents,
--         public_transport_usage,
--         measurement_date,
--         measurement_time,
--         ROW_NUMBER() OVER (PARTITION BY city_id ORDER BY measurement_date DESC, measurement_time DESC) as rn
--     FROM city_metrics
-- ) cm ON c.id = cm.city_id AND cm.rn = 1
-- ORDER BY c.name;

-- Query 2: Get metrics for a city in date range
-- SELECT 
--     cm.*,
--     c.name as city_name
-- FROM city_metrics cm
-- JOIN cities c ON cm.city_id = c.id
-- WHERE cm.city_id = 2
--     AND cm.measurement_date BETWEEN '2024-01-01' AND '2024-01-31'
-- ORDER BY cm.measurement_date DESC, cm.measurement_time DESC;

-- Query 3: Compare two cities
-- SELECT 
--     c1.name as city1_name,
--     cm1.aqi as city1_aqi,
--     cm1.traffic_congestion as city1_traffic,
--     c2.name as city2_name,
--     cm2.aqi as city2_aqi,
--     cm2.traffic_congestion as city2_traffic,
--     (cm1.aqi - cm2.aqi) as aqi_difference,
--     (cm1.traffic_congestion - cm2.traffic_congestion) as traffic_difference
-- FROM cities c1
-- JOIN city_metrics cm1 ON c1.id = cm1.city_id
-- JOIN cities c2 ON c2.id = 2
-- JOIN city_metrics cm2 ON c2.id = cm2.city_id
-- WHERE c1.id = 1
--     AND cm1.measurement_date = (SELECT MAX(measurement_date) FROM city_metrics WHERE city_id = 1)
--     AND cm2.measurement_date = (SELECT MAX(measurement_date) FROM city_metrics WHERE city_id = 2)
-- LIMIT 1;

-- Query 4: Get top 5 cities by AQI (worst)
-- SELECT 
--     c.name,
--     AVG(cm.aqi) as avg_aqi,
--     MAX(cm.aqi) as max_aqi,
--     COUNT(*) as measurements
-- FROM cities c
-- JOIN city_metrics cm ON c.id = cm.city_id
-- WHERE cm.measurement_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
-- GROUP BY c.id, c.name
-- ORDER BY avg_aqi DESC
-- LIMIT 5;

-- Query 5: Get user activity logs
-- SELECT 
--     u.email,
--     u.full_name,
--     l.action,
--     l.timestamp,
--     l.ip_address
-- FROM logs l
-- LEFT JOIN users u ON l.user_id = u.id
-- ORDER BY l.timestamp DESC
-- LIMIT 100;

-- Query 6: Get analytics summary for all cities
-- SELECT 
--     c.name,
--     a.metric_name,
--     a.weekly_avg,
--     a.monthly_avg,
--     a.trend,
--     a.calculated_date
-- FROM analytics a
-- JOIN cities c ON a.city_id = c.id
-- WHERE a.calculated_date = CURDATE()
-- ORDER BY c.name, a.metric_name;

-- Query 7: Get cities with improving trends
-- SELECT 
--     c.name,
--     COUNT(CASE WHEN a.trend = 'improving' THEN 1 END) as improving_metrics,
--     COUNT(CASE WHEN a.trend = 'worsening' THEN 1 END) as worsening_metrics,
--     COUNT(CASE WHEN a.trend = 'stable' THEN 1 END) as stable_metrics
-- FROM cities c
-- JOIN analytics a ON c.id = a.city_id
-- WHERE a.calculated_date = CURDATE()
-- GROUP BY c.id, c.name
-- HAVING improving_metrics > worsening_metrics
-- ORDER BY improving_metrics DESC;

-- Query 8: Get daily metrics summary
-- SELECT 
--     DATE(measurement_date) as date,
--     city_id,
--     AVG(aqi) as avg_aqi,
--     AVG(traffic_congestion) as avg_traffic,
--     SUM(safety_incidents) as total_incidents,
--     AVG(public_transport_usage) as avg_transport
-- FROM city_metrics
-- WHERE measurement_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
-- GROUP BY DATE(measurement_date), city_id
-- ORDER BY date DESC, city_id;

-- =====================================================
-- VIEWS
-- =====================================================

-- View: Latest city metrics
CREATE OR REPLACE VIEW v_latest_city_metrics AS
SELECT 
    c.id as city_id,
    c.name as city_name,
    cm.aqi,
    cm.pm25,
    cm.pm10,
    cm.traffic_congestion,
    cm.safety_incidents,
    cm.public_transport_usage,
    cm.measurement_date,
    cm.measurement_time,
    cm.created_at
FROM cities c
JOIN (
    SELECT 
        city_id,
        aqi,
        pm25,
        pm10,
        traffic_congestion,
        safety_incidents,
        public_transport_usage,
        measurement_date,
        measurement_time,
        created_at,
        ROW_NUMBER() OVER (PARTITION BY city_id ORDER BY measurement_date DESC, measurement_time DESC) as rn
    FROM city_metrics
) cm ON c.id = cm.city_id AND cm.rn = 1;

-- View: City statistics summary
CREATE OR REPLACE VIEW v_city_statistics AS
SELECT 
    c.id,
    c.name,
    COUNT(DISTINCT cm.measurement_date) as days_with_data,
    AVG(cm.aqi) as avg_aqi,
    AVG(cm.traffic_congestion) as avg_traffic,
    AVG(cm.safety_incidents) as avg_safety_incidents,
    AVG(cm.public_transport_usage) as avg_transport,
    MAX(cm.measurement_date) as last_measurement
FROM cities c
LEFT JOIN city_metrics cm ON c.id = cm.city_id
GROUP BY c.id, c.name;

-- =====================================================
-- TRIGGERS
-- =====================================================

DELIMITER //

-- Trigger: Log city metric insertions
CREATE TRIGGER IF NOT EXISTS trg_log_metric_insert
AFTER INSERT ON city_metrics
FOR EACH ROW
BEGIN
    INSERT INTO logs (user_id, action, timestamp)
    VALUES (
        NULL,
        CONCAT('New metric recorded for city_id: ', NEW.city_id, ' - AQI: ', IFNULL(NEW.aqi, 'N/A')),
        NOW()
    );
END //

-- Trigger: Update analytics when new metrics are added
CREATE TRIGGER IF NOT EXISTS trg_update_analytics
AFTER INSERT ON city_metrics
FOR EACH ROW
BEGIN
    -- Update weekly average for AQI
    INSERT INTO analytics (city_id, metric_name, weekly_avg, calculated_date)
    SELECT 
        NEW.city_id,
        'aqi',
        AVG(aqi),
        CURDATE()
    FROM city_metrics
    WHERE city_id = NEW.city_id
        AND measurement_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
    ON DUPLICATE KEY UPDATE 
        weekly_avg = VALUES(weekly_avg),
        updated_at = NOW();
END //

DELIMITER ;

-- =====================================================
-- END OF SCHEMA
-- =====================================================


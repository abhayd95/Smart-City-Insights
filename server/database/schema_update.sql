-- Update schema to include new fields and tables

USE smart_city_db;

-- Add established_year to cities table if it doesn't exist
ALTER TABLE cities 
ADD COLUMN IF NOT EXISTS established_year INT AFTER area_km2;

-- Update city_metrics table to include pm25 and pm10
ALTER TABLE city_metrics
ADD COLUMN IF NOT EXISTS pm25 DECIMAL(6,2) AFTER aqi,
ADD COLUMN IF NOT EXISTS pm10 DECIMAL(6,2) AFTER pm25;

-- Create analytics table
CREATE TABLE IF NOT EXISTS analytics (
  id INT AUTO_INCREMENT PRIMARY KEY,
  city_id INT NOT NULL,
  metric_name VARCHAR(50) NOT NULL,
  weekly_avg DECIMAL(10,2),
  monthly_avg DECIMAL(10,2),
  trend ENUM('improving', 'worsening', 'stable') DEFAULT 'stable',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (city_id) REFERENCES cities(id) ON DELETE CASCADE,
  UNIQUE KEY unique_city_metric (city_id, metric_name),
  INDEX idx_city_id (city_id),
  INDEX idx_metric_name (metric_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Update users table to include full_name and assigned_cities
ALTER TABLE users
ADD COLUMN IF NOT EXISTS full_name VARCHAR(100) AFTER email,
ADD COLUMN IF NOT EXISTS role ENUM('user', 'admin') DEFAULT 'user' AFTER password_hash,
ADD COLUMN IF NOT EXISTS assigned_cities TEXT AFTER role;

-- Rename password column if needed
ALTER TABLE users
CHANGE COLUMN password password_hash VARCHAR(255) NOT NULL;


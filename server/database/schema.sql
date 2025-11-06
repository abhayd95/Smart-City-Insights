-- Smart City Insights Database Schema

-- Create database
CREATE DATABASE IF NOT EXISTS smart_city_db;
USE smart_city_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Cities table
CREATE TABLE IF NOT EXISTS cities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  population INT,
  area_km2 DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- City metrics table
CREATE TABLE IF NOT EXISTS city_metrics (
  id INT AUTO_INCREMENT PRIMARY KEY,
  city_id INT NOT NULL,
  aqi INT,
  traffic DECIMAL(5, 2),
  safety INT,
  transport DECIMAL(5, 2),
  population_density DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (city_id) REFERENCES cities(id) ON DELETE CASCADE,
  INDEX idx_city_id (city_id),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Pollution hotspots table
CREATE TABLE IF NOT EXISTS pollution_hotspots (
  id INT AUTO_INCREMENT PRIMARY KEY,
  city_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  aqi INT NOT NULL,
  level ENUM('low', 'medium', 'high') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (city_id) REFERENCES cities(id) ON DELETE CASCADE,
  INDEX idx_city_id (city_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Traffic zones table
CREATE TABLE IF NOT EXISTS traffic_zones (
  id INT AUTO_INCREMENT PRIMARY KEY,
  city_id INT NOT NULL,
  name VARCHAR(100),
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  congestion DECIMAL(5, 2) NOT NULL,
  radius INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (city_id) REFERENCES cities(id) ON DELETE CASCADE,
  INDEX idx_city_id (city_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert sample cities
INSERT INTO cities (name, latitude, longitude, population, area_km2) VALUES
('Mumbai', 19.0760, 72.8777, 12442373, 603.4),
('Delhi', 28.6139, 77.2090, 11034555, 1484.0),
('Bangalore', 12.9716, 77.5946, 8443675, 709.5),
('Hyderabad', 17.3850, 78.4867, 6993262, 650.0),
('Chennai', 13.0827, 80.2707, 7088000, 426.0),
('Kolkata', 22.5726, 88.3639, 4486679, 185.0),
('Pune', 18.5204, 73.8567, 3124458, 331.3),
('Ahmedabad', 23.0225, 72.5714, 5570585, 464.0)
ON DUPLICATE KEY UPDATE name=name;

-- Insert sample metrics for Delhi
INSERT INTO city_metrics (city_id, aqi, traffic, safety, transport, population_density) VALUES
(2, 180, 75.5, 72, 65.0, 32000),
(2, 175, 76.2, 73, 65.5, 32100),
(2, 185, 74.8, 71, 64.8, 31950)
ON DUPLICATE KEY UPDATE city_id=city_id;

-- Insert sample pollution hotspots for Delhi
INSERT INTO pollution_hotspots (city_id, name, latitude, longitude, aqi, level) VALUES
(2, 'Connaught Place', 28.6139, 77.2090, 180, 'high'),
(2, 'Karol Bagh', 28.6239, 77.2190, 95, 'medium'),
(2, 'Lodi Garden', 28.6039, 77.1990, 45, 'low'),
(2, 'Paharganj', 28.6339, 77.2290, 165, 'high'),
(2, 'India Gate', 28.5939, 77.1890, 75, 'medium'),
(2, 'Rajpath', 28.6439, 77.2390, 55, 'low')
ON DUPLICATE KEY UPDATE name=name;

-- Insert sample traffic zones for Delhi
INSERT INTO traffic_zones (city_id, name, latitude, longitude, congestion, radius) VALUES
(2, 'Central Delhi', 28.6139, 77.2090, 85.0, 2000),
(2, 'North Delhi', 28.6239, 77.2190, 65.0, 1500),
(2, 'South Delhi', 28.6039, 77.1990, 35.0, 1200),
(2, 'East Delhi', 28.6339, 77.2290, 90.0, 1800),
(2, 'West Delhi', 28.5939, 77.1890, 45.0, 1000)
ON DUPLICATE KEY UPDATE name=name;


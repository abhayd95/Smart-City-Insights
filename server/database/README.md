# Smart City Insights - Database Setup Guide

## Quick Start

1. **Create the database:**
```bash
mysql -u root -p < database/schema_complete.sql
```

2. **Verify installation:**
```bash
mysql -u root -p -e "USE smart_city_db; SHOW TABLES;"
```

## Database Structure

### Tables

1. **cities** - City information
2. **city_metrics** - Real-time metrics data
3. **users** - User accounts and authentication
4. **analytics** - Calculated analytics and trends
5. **logs** - System and user activity logs

### Key Features

- ✅ Foreign key relationships with CASCADE
- ✅ CHECK constraints for data validation
- ✅ Indexes for performance optimization
- ✅ Stored procedures for common queries
- ✅ Views for simplified data access
- ✅ Triggers for automatic updates
- ✅ Sample data for testing

## Sample Data

The schema includes sample data for:
- 5 cities (Mumbai, Delhi, Bangalore, Hyderabad, Chennai)
- Multiple metric entries per city
- 3 sample users (admin, editor, viewer)
- Analytics data
- Activity logs

## Useful Queries

See `queries.sql` for comprehensive query examples including:
- City metrics retrieval
- Comparison queries
- Trend analysis
- Statistics aggregation
- Time-based queries

## Stored Procedures

1. **GetLatestCityMetrics(city_id)** - Get latest metrics for a city
2. **GetCityMetricsStats(city_id, days)** - Get statistics for a period
3. **CalculateWeeklyAverage(city_id, metric)** - Calculate weekly average
4. **GetTrendAnalysis(city_id)** - Get trend comparison

## Views

1. **v_latest_city_metrics** - Latest metrics for all cities
2. **v_city_statistics** - Summary statistics per city

## Maintenance

### Backup Database
```bash
mysqldump -u root -p smart_city_db > backup.sql
```

### Restore Database
```bash
mysql -u root -p smart_city_db < backup.sql
```

### Reset Database
```bash
mysql -u root -p -e "DROP DATABASE IF EXISTS smart_city_db;"
mysql -u root -p < database/schema_complete.sql
```

## Indexes

All tables have appropriate indexes for:
- Primary keys (automatic)
- Foreign keys
- Frequently queried columns
- Date/time columns
- Composite indexes for common query patterns

## Constraints

- **CHECK constraints** validate data ranges (AQI 0-500, traffic 0-100, etc.)
- **UNIQUE constraints** prevent duplicate entries
- **FOREIGN KEY constraints** maintain referential integrity
- **ENUM constraints** limit role values

## Notes

- All timestamps use UTC
- Dates are stored in DATE format
- Times are stored in TIME format
- Decimal precision is optimized for each metric type
- Character sets use utf8mb4 for full Unicode support


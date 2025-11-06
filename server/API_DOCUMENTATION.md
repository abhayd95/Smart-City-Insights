# Smart City Insights API Documentation

## Base URL
```
http://localhost:5000/api
```

## Response Format
All responses follow this format:
```json
{
  "success": true|false,
  "data": {},
  "error": "Error message",
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

## Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

---

## 1. Cities Endpoints

### Get All Cities
```http
GET /api/cities
```

**Query Parameters:**
- `page` (optional, default: 1) - Page number
- `limit` (optional, default: 10) - Items per page
- `search` (optional) - Search by city name

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Delhi",
      "latitude": 28.6139,
      "longitude": 77.2090,
      "population": 11034555,
      "area_km2": 1484.0,
      "established_year": 1911
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 8,
    "totalPages": 1
  }
}
```

### Get Single City
```http
GET /api/cities/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Delhi",
    "latitude": 28.6139,
    "longitude": 77.2090,
    "population": 11034555,
    "area_km2": 1484.0
  }
}
```

### Create City (Admin Only)
```http
POST /api/cities
Authorization: Bearer <token>
```

**Body:**
```json
{
  "name": "New City",
  "latitude": 28.6139,
  "longitude": 77.2090,
  "population": 1000000,
  "area_km2": 500.0,
  "established_year": 2000
}
```

### Update City (Admin Only)
```http
PUT /api/cities/:id
Authorization: Bearer <token>
```

**Body:**
```json
{
  "name": "Updated City Name",
  "population": 1200000
}
```

### Delete City (Admin Only)
```http
DELETE /api/cities/:id
Authorization: Bearer <token>
```

---

## 2. Metrics Endpoints

### Get All Metrics for a City
```http
GET /api/metrics/city/:cityId
```

**Query Parameters:**
- `page` (optional, default: 1)
- `limit` (optional, default: 50)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "city_id": 2,
      "aqi": 180,
      "pm25": 95,
      "pm10": 120,
      "traffic": 75.5,
      "safety": 72,
      "transport": 65.0,
      "population_density": 32000,
      "created_at": "2024-01-15T10:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 100,
    "totalPages": 2
  }
}
```

### Get Latest Metrics
```http
GET /api/metrics/city/:cityId/latest
```

### Get Metrics by Date Range
```http
GET /api/metrics/city/:cityId/range?startDate=2024-01-01&endDate=2024-01-31
```

**Query Parameters:**
- `startDate` (required) - Format: YYYY-MM-DD
- `endDate` (required) - Format: YYYY-MM-DD
- `page` (optional)
- `limit` (optional)

### Get Metrics Statistics
```http
GET /api/metrics/city/:cityId/statistics?days=30
```

**Query Parameters:**
- `days` (optional, default: 30) - Number of days

### Compare Cities
```http
GET /api/metrics/compare?city1=1&city2=2
```

**Query Parameters:**
- `city1` (required) - City ID
- `city2` (required) - City ID

**Response:**
```json
{
  "success": true,
  "data": {
    "city1": {
      "latest": { "aqi": 180, "traffic": 75 },
      "averages": { "avg_aqi": 175, "avg_traffic": 74 }
    },
    "city2": {
      "latest": { "aqi": 145, "traffic": 85 },
      "averages": { "avg_aqi": 140, "avg_traffic": 82 }
    },
    "comparison": {
      "aqi": {
        "city1": 180,
        "city2": 145,
        "difference": 35,
        "winner": 2
      }
    }
  }
}
```

### Upload Metrics (Admin Only)
```http
POST /api/metrics
Authorization: Bearer <token>
```

**Body:**
```json
{
  "city_id": 2,
  "aqi": 180,
  "pm25": 95,
  "pm10": 120,
  "traffic": 75.5,
  "safety": 72,
  "transport": 65.0,
  "population_density": 32000
}
```

---

## 3. Users Endpoints

### Register User
```http
POST /api/users/register
```

**Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "full_name": "John Doe"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "data": {
    "id": 1,
    "email": "user@example.com",
    "full_name": "John Doe",
    "role": "user"
  }
}
```

### Login
```http
POST /api/users/login
```

**Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### Get Profile (Authenticated)
```http
GET /api/users/profile
Authorization: Bearer <token>
```

### Update Profile (Authenticated)
```http
PUT /api/users/profile
Authorization: Bearer <token>
```

**Body:**
```json
{
  "full_name": "Updated Name",
  "password": "newpassword123"
}
```

### Save Preferences (Authenticated)
```http
POST /api/users/preferences
Authorization: Bearer <token>
```

**Body:**
```json
{
  "theme": "dark",
  "language": "en",
  "default_city": 2,
  "notifications": true
}
```

---

## 4. Analytics Endpoints

### Get Trend Analysis
```http
GET /api/analytics/city/:cityId/trends
```

**Response:**
```json
{
  "success": true,
  "data": {
    "aqi": {
      "current": 180,
      "previous": 185,
      "change": -2.7,
      "trend": "decreasing"
    },
    "traffic": {
      "current": 75,
      "previous": 72,
      "change": 4.2,
      "trend": "increasing"
    }
  }
}
```

### Get Recommendations
```http
GET /api/analytics/city/:cityId/recommendations
```

**Response:**
```json
{
  "success": true,
  "data": {
    "city_id": 2,
    "current_metrics": {
      "aqi": 180,
      "traffic": 75,
      "safety": 72
    },
    "trends": {},
    "recommendations": [
      {
        "category": "Air Quality",
        "priority": "high",
        "issue": "High AQI (180)",
        "recommendation": "Limit outdoor activities",
        "action": "Monitor AQI levels"
      }
    ]
  }
}
```

### Get Averages
```http
GET /api/analytics/city/:cityId/averages?metric=aqi
```

**Query Parameters:**
- `metric` (optional) - Filter by specific metric (aqi, traffic, safety, transport, pm25, pm10)

**Response:**
```json
{
  "success": true,
  "data": {
    "aqi": {
      "weekly": {
        "metric": "aqi",
        "weekly_avg": 175.5,
        "weekly_min": 160,
        "weekly_max": 190,
        "data_points": 7,
        "period": "7 days"
      },
      "monthly": {
        "metric": "aqi",
        "monthly_avg": 178.2,
        "monthly_min": 150,
        "monthly_max": 200,
        "data_points": 30,
        "period": "30 days"
      }
    }
  }
}
```

---

## 5. Public Endpoints

### Get Dashboard Data
```http
GET /api/public/dashboard/:cityId
```

**Response:**
```json
{
  "success": true,
  "data": {
    "city": {
      "id": 2,
      "name": "Delhi",
      "latitude": 28.6139,
      "longitude": 77.2090,
      "population": 11034555
    },
    "metrics": {
      "aqi": 180,
      "traffic": 75.5,
      "safety": 72
    },
    "statistics": {
      "avg_aqi": 175.5,
      "min_aqi": 160,
      "max_aqi": 190
    },
    "trends": {},
    "last_updated": "2024-01-15T10:00:00.000Z"
  }
}
```

### Get Public Insights
```http
GET /api/public/insights/:cityId
```

**Response:**
```json
{
  "success": true,
  "data": {
    "city": {
      "id": 2,
      "name": "Delhi"
    },
    "insights": [
      {
        "id": 1,
        "title": "Air Quality Trend",
        "icon": "air",
        "value": 180,
        "status": "poor",
        "statusText": "Unhealthy",
        "description": "AQI has increased by 5.2% compared to last week",
        "trend": "increasing",
        "weekly_avg": 175.5
      }
    ],
    "trends": {},
    "recommendations": [],
    "generated_at": "2024-01-15T10:00:00.000Z"
  }
}
```

---

## Authentication

Most endpoints require JWT authentication. Include the token in the Authorization header:

```http
Authorization: Bearer <your_jwt_token>
```

To get a token, register or login:
```http
POST /api/users/register
POST /api/users/login
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "error": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "error": "Not authorized to access this route"
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Server error message"
}
```


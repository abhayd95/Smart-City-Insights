# API Integration Guide

Complete API integration layer for Smart City Insights frontend.

## Quick Start

1. **Set up environment variable:**
```bash
# Create .env file in root directory
VITE_API_URL=http://localhost:5000/api
```

2. **Import and use:**
```jsx
import { useFetchCities } from '../hooks/useFetchCities'

function MyComponent() {
  const { data, loading, error } = useFetchCities()
  // Use data, loading, error states
}
```

## API Services

### City Service (`cityService.js`)

All methods return promises and handle errors automatically.

```javascript
import {
  getAllCities,
  getCityData,
  getMetricsByCity,
  compareMetrics,
  getInsights,
} from '../services/cityService'

// Get all cities
const cities = await getAllCities({ page: 1, limit: 10 })

// Get city by ID
const city = await getCityData(2)

// Get metrics
const metrics = await getMetricsByCity(2, { page: 1, limit: 50 })

// Compare cities
const comparison = await compareMetrics(1, 2)

// Get insights
const insights = await getInsights(2)
```

### Auth Service (`authService.js`)

```javascript
import { login, register, logout, getCurrentUser } from '../services/authService'

// Login
const result = await login({ email: 'user@example.com', password: 'password' })

// Register
const result = await register({ email, password, full_name })

// Logout
logout()

// Get current user
const user = await getCurrentUser()
```

## React Hooks

### useFetchCities

Fetch all cities with optional metrics.

```jsx
const { data, loading, error, refetch } = useFetchCities({
  withMetrics: true,
  params: { page: 1, limit: 10, search: 'Delhi' },
  enabled: true,
})
```

### useFetchMetrics

Fetch metrics for a city.

```jsx
const { data, loading, error, refetch } = useFetchMetrics(cityId, {
  type: 'latest', // 'latest', 'all', 'range', 'statistics'
  startDate: '2024-01-01', // For 'range' type
  endDate: '2024-01-31', // For 'range' type
  days: 30, // For 'statistics' type
  params: { page: 1, limit: 50 },
})
```

### useCompareMetrics

Compare two cities.

```jsx
const { data, loading, error, refetch } = useCompareMetrics(city1, city2)
```

### useInsights

Fetch insights for a city.

```jsx
const { data, loading, error, refetch } = useInsights(cityId, {
  type: 'insights', // 'insights', 'dashboard', 'trends', 'recommendations', 'averages'
  metric: 'aqi', // Optional for 'averages' type
})
```

## Components

### LoadingSpinner

```jsx
import LoadingSpinner from '../components/LoadingSpinner'

<LoadingSpinner size="md" /> // sm, md, lg, xl
```

### SkeletonLoader

```jsx
import SkeletonLoader from '../components/SkeletonLoader'

<SkeletonLoader type="card" count={3} /> // card, list, table
```

### ErrorMessage

```jsx
import ErrorMessage from '../components/ErrorMessage'

<ErrorMessage error={error} onRetry={refetch} />
```

### ErrorBoundary

Already integrated in App.jsx. Catches React errors.

## Features

✅ **Automatic JWT token handling** - Tokens stored in localStorage  
✅ **Request retry logic** - Automatic retry on failure  
✅ **Response caching** - 5-minute cache for better performance  
✅ **Error handling** - User-friendly error messages  
✅ **Loading states** - Built-in loading indicators  
✅ **TypeScript-ready** - Easy to add types  

## Error Handling

All API calls automatically handle:
- Network errors
- Server errors (500+)
- Authentication errors (401)
- Validation errors (400)
- Not found errors (404)

## Caching

Responses are cached for 5 minutes. Clear cache:

```javascript
import { clearCache } from '../services/cityService'

// Clear all cache
clearCache()

// Clear specific cache
clearCache('cities')
```

## Authentication

JWT tokens are automatically:
- Stored in localStorage on login/register
- Added to request headers
- Removed on 401 errors
- Cleared on logout

## Example Usage

See `src/examples/ApiUsageExample.jsx` for complete examples.


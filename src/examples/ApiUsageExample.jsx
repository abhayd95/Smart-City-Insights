/**
 * Example usage of API services and hooks
 * This file demonstrates how to use the API integration layer
 */

import { useFetchCities } from '../hooks/useFetchCities'
import { useFetchMetrics } from '../hooks/useFetchMetrics'
import { useCompareMetrics } from '../hooks/useCompareMetrics'
import { useInsights } from '../hooks/useInsights'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'
import SkeletonLoader from '../components/SkeletonLoader'

// Example 1: Fetch all cities
export const CitiesListExample = () => {
  const { data, loading, error, refetch } = useFetchCities({
    withMetrics: true,
    params: { page: 1, limit: 10 },
  })

  if (loading) return <SkeletonLoader type="card" count={3} />
  if (error) return <ErrorMessage error={error} onRetry={refetch} />

  return (
    <div>
      {data?.data?.map((city) => (
        <div key={city.id}>{city.name}</div>
      ))}
    </div>
  )
}

// Example 2: Fetch metrics for a city
export const CityMetricsExample = ({ cityId }) => {
  const { data, loading, error, refetch } = useFetchMetrics(cityId, {
    type: 'latest',
  })

  if (loading) return <LoadingSpinner />
  if (error) return <ErrorMessage error={error} onRetry={refetch} />

  return (
    <div>
      <p>AQI: {data?.data?.aqi}</p>
      <p>Traffic: {data?.data?.traffic_congestion}%</p>
    </div>
  )
}

// Example 3: Compare two cities
export const CityComparisonExample = ({ city1, city2 }) => {
  const { data, loading, error, refetch } = useCompareMetrics(city1, city2)

  if (loading) return <LoadingSpinner size="lg" />
  if (error) return <ErrorMessage error={error} onRetry={refetch} />

  return (
    <div>
      <h3>Comparison</h3>
      <p>City 1 AQI: {data?.data?.city1?.latest?.aqi}</p>
      <p>City 2 AQI: {data?.data?.city2?.latest?.aqi}</p>
    </div>
  )
}

// Example 4: Fetch insights
export const InsightsExample = ({ cityId }) => {
  const { data, loading, error, refetch } = useInsights(cityId, {
    type: 'insights',
  })

  if (loading) return <SkeletonLoader type="list" count={5} />
  if (error) return <ErrorMessage error={error} onRetry={refetch} />

  return (
    <div>
      {data?.data?.insights?.map((insight) => (
        <div key={insight.id}>
          <h4>{insight.title}</h4>
          <p>{insight.description}</p>
        </div>
      ))}
    </div>
  )
}

// Example 5: Fetch metrics by date range
export const DateRangeMetricsExample = ({ cityId }) => {
  const startDate = '2024-01-01'
  const endDate = '2024-01-31'

  const { data, loading, error } = useFetchMetrics(cityId, {
    type: 'range',
    startDate,
    endDate,
    params: { page: 1, limit: 50 },
  })

  if (loading) return <LoadingSpinner />
  if (error) return <ErrorMessage error={error} />

  return (
    <div>
      <p>Total records: {data?.pagination?.total}</p>
      {data?.data?.map((metric) => (
        <div key={metric.id}>
          Date: {metric.measurement_date}, AQI: {metric.aqi}
        </div>
      ))}
    </div>
  )
}


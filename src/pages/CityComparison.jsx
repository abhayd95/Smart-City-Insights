import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const CityComparison = () => {
  const navigate = useNavigate()
  const [selectedCity1, setSelectedCity1] = useState('Delhi')
  const [selectedCity2, setSelectedCity2] = useState('Mumbai')
  const [language, setLanguage] = useState('en')
  const [comparisonData, setComparisonData] = useState(null)

  const cities = [
    'Mumbai',
    'Delhi',
    'Bangalore',
    'Hyderabad',
    'Chennai',
    'Kolkata',
    'Pune',
    'Ahmedabad',
  ]

  useEffect(() => {
    // Generate mock comparison data
    const generateCityData = (cityName) => {
      const baseValues = {
        Delhi: { aqi: 180, traffic: 75, safety: 72, transport: 65, population: 32000 },
        Mumbai: { aqi: 145, traffic: 85, safety: 78, transport: 70, population: 28000 },
        Bangalore: { aqi: 95, traffic: 65, safety: 85, transport: 55, population: 15000 },
        Hyderabad: { aqi: 110, traffic: 60, safety: 80, transport: 50, population: 12000 },
        Chennai: { aqi: 125, traffic: 70, safety: 75, transport: 60, population: 14000 },
        Kolkata: { aqi: 160, traffic: 80, safety: 70, transport: 68, population: 18000 },
        Pune: { aqi: 85, traffic: 55, safety: 88, transport: 45, population: 8000 },
        Ahmedabad: { aqi: 130, traffic: 65, safety: 82, transport: 52, population: 10000 },
      }

      return baseValues[cityName] || { aqi: 100, traffic: 60, safety: 75, transport: 55, population: 10000 }
    }

    const data1 = generateCityData(selectedCity1)
    const data2 = generateCityData(selectedCity2)

    setComparisonData({
      city1: { name: selectedCity1, ...data1 },
      city2: { name: selectedCity2, ...data2 },
    })
  }, [selectedCity1, selectedCity2])

  const getWinner = (metric, city1Value, city2Value) => {
    // For AQI and Traffic, lower is better
    // For Safety, Transport, and Population, higher is better
    if (metric === 'aqi' || metric === 'traffic') {
      return city1Value < city2Value ? 1 : 2
    } else {
      return city1Value > city2Value ? 1 : 2
    }
  }

  const getMetricLabel = (metric) => {
    const labels = {
      aqi: 'Air Quality Index',
      traffic: 'Traffic Congestion %',
      safety: 'Public Safety Score',
      transport: 'Public Transport Usage %',
      population: 'Population Density /km²',
    }
    return labels[metric] || metric
  }

  const getMetricColor = (metric, value) => {
    if (metric === 'aqi') {
      if (value <= 50) return 'text-green-500'
      if (value <= 100) return 'text-yellow-500'
      return 'text-red-500'
    }
    if (metric === 'traffic') {
      if (value < 40) return 'text-green-500'
      if (value < 70) return 'text-yellow-500'
      return 'text-red-500'
    }
    if (metric === 'safety') {
      if (value >= 80) return 'text-green-500'
      if (value >= 60) return 'text-yellow-500'
      return 'text-red-500'
    }
    if (metric === 'transport') {
      if (value >= 60) return 'text-green-500'
      if (value >= 40) return 'text-yellow-500'
      return 'text-red-500'
    }
    return 'text-blue-500'
  }

  const getInsight = (metric, city1Value, city2Value, city1Name, city2Name) => {
    const winner = getWinner(metric, city1Value, city2Value)
    const winnerCity = winner === 1 ? city1Name : city2Name
    const loserCity = winner === 1 ? city2Name : city1Name
    const winnerValue = winner === 1 ? city1Value : city2Value
    const loserValue = winner === 1 ? city2Value : city1Value
    const difference = Math.abs(winnerValue - loserValue)
    const percentage = ((difference / loserValue) * 100).toFixed(1)

    const insights = {
      aqi: `${winnerCity} has ${percentage}% better air quality (${difference} points lower AQI) than ${loserCity}.`,
      traffic: `${winnerCity} has ${percentage}% less traffic congestion than ${loserCity}.`,
      safety: `${winnerCity} has a ${difference}-point higher safety score, making it ${percentage}% safer than ${loserCity}.`,
      transport: `${winnerCity} has ${percentage}% higher public transport usage, indicating better infrastructure.`,
      population: `${winnerCity} has ${percentage}% ${winnerValue > loserValue ? 'higher' : 'lower'} population density.`,
    }

    return insights[metric] || `${winnerCity} performs better in this metric.`
  }

  if (!comparisonData) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    )
  }

  const metrics = ['aqi', 'traffic', 'safety', 'transport', 'population']

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar
        selectedCity={selectedCity1}
        onCityChange={(city) => setSelectedCity1(city)}
        language={language}
        onLanguageChange={setLanguage}
      />

      <main className="pt-16 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 mb-4 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Back to Dashboard</span>
            </button>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              City Comparison
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Compare metrics between two cities
            </p>
          </motion.div>

          {/* City Selectors */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
          >
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Select First City
              </label>
              <select
                value={selectedCity1}
                onChange={(e) => setSelectedCity1(e.target.value)}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Select Second City
              </label>
              <select
                value={selectedCity2}
                onChange={(e) => setSelectedCity2(e.target.value)}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {cities
                  .filter((city) => city !== selectedCity1)
                  .map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
              </select>
            </div>
          </motion.div>

          {/* Comparison Cards */}
          <div className="space-y-6">
            {metrics.map((metric, index) => {
              const city1Value = comparisonData.city1[metric]
              const city2Value = comparisonData.city2[metric]
              const winner = getWinner(metric, city1Value, city2Value)
              const maxValue = Math.max(city1Value, city2Value)

              return (
                <motion.div
                  key={metric}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="bg-gray-800 rounded-xl p-6 border border-gray-700"
                >
                  <h3 className="text-xl font-bold text-white mb-6">
                    {getMetricLabel(metric)}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* City 1 */}
                    <div className="relative">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-lg font-semibold text-white">
                          {comparisonData.city1.name}
                        </span>
                        {winner === 1 && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center"
                          >
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          </motion.div>
                        )}
                      </div>
                      <div className="mb-2">
                        <span className={`text-3xl font-bold ${getMetricColor(metric, city1Value)}`}>
                          {city1Value}
                          {metric === 'aqi' ? '' : metric === 'population' ? '' : '%'}
                        </span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(city1Value / maxValue) * 100}%` }}
                          transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                          className={`h-full ${
                            winner === 1 ? 'bg-green-500' : 'bg-gray-600'
                          }`}
                        />
                      </div>
                    </div>

                    {/* City 2 */}
                    <div className="relative">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-lg font-semibold text-white">
                          {comparisonData.city2.name}
                        </span>
                        {winner === 2 && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center"
                          >
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          </motion.div>
                        )}
                      </div>
                      <div className="mb-2">
                        <span className={`text-3xl font-bold ${getMetricColor(metric, city2Value)}`}>
                          {city2Value}
                          {metric === 'aqi' ? '' : metric === 'population' ? '' : '%'}
                        </span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(city2Value / maxValue) * 100}%` }}
                          transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                          className={`h-full ${
                            winner === 2 ? 'bg-green-500' : 'bg-gray-600'
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Insight */}
                  <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                    <p className="text-sm text-blue-300">
                      💡 {getInsight(
                        metric,
                        city1Value,
                        city2Value,
                        comparisonData.city1.name,
                        comparisonData.city2.name
                      )}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="mt-8 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl p-6 border border-blue-500/20"
          >
            <h3 className="text-xl font-bold text-white mb-4">Overall Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-400 mb-2">City 1 Wins:</p>
                <p className="text-lg font-semibold text-white">
                  {metrics.filter(
                    (m) => getWinner(m, comparisonData.city1[m], comparisonData.city2[m]) === 1
                  ).length}{' '}
                  metrics
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-2">City 2 Wins:</p>
                <p className="text-lg font-semibold text-white">
                  {metrics.filter(
                    (m) => getWinner(m, comparisonData.city1[m], comparisonData.city2[m]) === 2
                  ).length}{' '}
                  metrics
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default CityComparison


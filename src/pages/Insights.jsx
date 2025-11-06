import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Insights = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const selectedCity = location.state?.city || 'Delhi'
  const [language, setLanguage] = useState('en')
  const [insights, setInsights] = useState([])

  useEffect(() => {
    // Generate mock insights data
    const mockInsights = [
      {
        id: 1,
        title: 'Air Quality Trend',
        icon: (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ),
        value: '12%',
        status: 'improving',
        statusText: 'Improving',
        description: 'AQI has decreased by 12% compared to last month',
        color: 'text-green-500',
        bgColor: 'bg-green-500/10',
        borderColor: 'border-green-500/20',
        trend: 'down',
      },
      {
        id: 2,
        title: 'Traffic Pattern',
        icon: (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
        ),
        value: '8-10 AM',
        status: 'peak',
        statusText: 'Peak Hours',
        description: 'Highest traffic congestion occurs between 8-10 AM and 5-7 PM',
        color: 'text-orange-500',
        bgColor: 'bg-orange-500/10',
        borderColor: 'border-orange-500/20',
        trend: 'stable',
      },
      {
        id: 3,
        title: 'Safety Statistics',
        icon: (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        ),
        value: '-8%',
        status: 'improving',
        statusText: 'Decreased',
        description: 'Crime incidents reduced by 8% this week compared to last week',
        color: 'text-green-500',
        bgColor: 'bg-green-500/10',
        borderColor: 'border-green-500/20',
        trend: 'down',
      },
      {
        id: 4,
        title: 'Best Time to Travel',
        icon: (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ),
        value: '10 AM - 2 PM',
        status: 'optimal',
        statusText: 'Optimal',
        description: 'Lowest traffic congestion during midday hours',
        color: 'text-blue-500',
        bgColor: 'bg-blue-500/10',
        borderColor: 'border-blue-500/20',
        trend: 'stable',
      },
      {
        id: 5,
        title: 'Pollution Hotspots',
        icon: (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        ),
        value: '3 Areas',
        status: 'warning',
        statusText: 'High AQI',
        description: 'Connaught Place, Paharganj, and Karol Bagh show elevated pollution levels',
        color: 'text-red-500',
        bgColor: 'bg-red-500/10',
        borderColor: 'border-red-500/20',
        trend: 'up',
      },
      {
        id: 6,
        title: 'Recommendations',
        icon: (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        ),
        value: '5 Tips',
        status: 'info',
        statusText: 'AI Generated',
        description: 'Use public transport, avoid peak hours, plant trees, reduce vehicle emissions, monitor AQI daily',
        color: 'text-purple-500',
        bgColor: 'bg-purple-500/10',
        borderColor: 'border-purple-500/20',
        trend: 'stable',
      },
    ]

    setInsights(mockInsights)
  }, [])

  const getTrendIcon = (trend) => {
    if (trend === 'down') {
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    } else if (trend === 'up') {
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
        </svg>
      )
    }
    return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
      </svg>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar
        selectedCity={selectedCity}
        onCityChange={(city) => navigate('/insights', { state: { city } })}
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
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => navigate('/dashboard', { state: { city: selectedCity } })}
                className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                <span>Back to Dashboard</span>
              </button>
              <button
                onClick={() => navigate('/comparison')}
                className="flex items-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors text-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <span>Compare Cities</span>
              </button>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              {selectedCity} Insights
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Detailed analysis and recommendations for {selectedCity}
            </p>
          </motion.div>

          {/* Insights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {insights.map((insight, index) => (
              <motion.div
                key={insight.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className={`${insight.bgColor} ${insight.borderColor} border-2 rounded-xl p-6 cursor-pointer card-hover`}
                onClick={() => {
                  // Could navigate to detail page or show modal
                  console.log('Clicked insight:', insight.title)
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`${insight.color} p-3 rounded-lg bg-opacity-20`}>
                    {insight.icon}
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs font-semibold ${insight.color}`}>
                      {insight.statusText}
                    </span>
                    {getTrendIcon(insight.trend)}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {insight.title}
                </h3>

                <div className="mb-3">
                  <span className={`text-3xl font-bold ${insight.color}`}>
                    {insight.value}
                  </span>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {insight.description}
                </p>

                {/* Additional details for specific insights */}
                {insight.id === 2 && (
                  <div className="mt-4 pt-4 border-t border-gray-700">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500">Morning Peak:</span>
                      <span className="text-orange-500 font-semibold">8-10 AM</span>
                    </div>
                    <div className="flex items-center justify-between text-xs mt-1">
                      <span className="text-gray-500">Evening Peak:</span>
                      <span className="text-orange-500 font-semibold">5-7 PM</span>
                    </div>
                  </div>
                )}

                {insight.id === 5 && (
                  <div className="mt-4 pt-4 border-t border-gray-700">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">1. Connaught Place</span>
                        <span className="text-red-500 font-semibold">AQI: 180</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">2. Paharganj</span>
                        <span className="text-red-500 font-semibold">AQI: 165</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">3. Karol Bagh</span>
                        <span className="text-yellow-500 font-semibold">AQI: 95</span>
                      </div>
                    </div>
                  </div>
                )}

                {insight.id === 6 && (
                  <div className="mt-4 pt-4 border-t border-gray-700">
                    <ul className="space-y-2 text-xs text-gray-400">
                      <li className="flex items-start">
                        <span className="text-purple-500 mr-2">•</span>
                        <span>Use public transport during peak hours</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-purple-500 mr-2">•</span>
                        <span>Plan travel between 10 AM - 2 PM</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-purple-500 mr-2">•</span>
                        <span>Monitor AQI before outdoor activities</span>
                      </li>
                    </ul>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Insights


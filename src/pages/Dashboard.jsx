import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import Footer from '../components/Footer'
import InteractiveMap from '../components/InteractiveMap'
import Charts from '../components/Charts'

const Dashboard = () => {
  const navigate = useNavigate()
  const [selectedCity, setSelectedCity] = useState('Delhi')
  const [language, setLanguage] = useState('en')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [metrics, setMetrics] = useState({
    aqi: 45,
    traffic: 35,
    safety: 85,
    transport: 65,
    population: 3200,
  })

  // Simulate real-time data updates
  useEffect(() => {
    // Auto-open sidebar on desktop, keep closed on mobile
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(true)
      } else {
        setSidebarOpen(false)
      }
    }
    
    handleResize()
    window.addEventListener('resize', handleResize)
    
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        aqi: Math.max(0, Math.min(300, prev.aqi + Math.floor(Math.random() * 10 - 5))),
        traffic: Math.max(0, Math.min(100, prev.traffic + Math.floor(Math.random() * 6 - 3))),
        safety: Math.max(0, Math.min(100, prev.safety + Math.floor(Math.random() * 4 - 2))),
        transport: Math.max(0, Math.min(100, prev.transport + Math.floor(Math.random() * 6 - 3))),
        population: Math.max(0, prev.population + Math.floor(Math.random() * 100 - 50)),
      }))
    }, 5000) // Update every 5 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar
        selectedCity={selectedCity}
        onCityChange={setSelectedCity}
        language={language}
        onLanguageChange={setLanguage}
      />
      
      <Sidebar metrics={metrics} isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="lg:ml-80 pt-16 pb-16 px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-7xl mx-auto"
        >
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {selectedCity} Dashboard
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Real-time insights and analytics for {selectedCity}
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => navigate('/insights', { state: { city: selectedCity } })}
                className="hidden sm:flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                <span>Insights</span>
              </button>
              <button
                onClick={() => navigate('/comparison')}
                className="hidden sm:flex items-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <span>Compare</span>
              </button>
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-3 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Interactive Map Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-8"
          >
            <div className="bg-gray-800 rounded-xl p-4 sm:p-6 border border-gray-700 shadow-2xl">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <span className="w-3 h-3 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
                Interactive City Map
              </h2>
              <div className="h-[500px] sm:h-[600px]">
                <InteractiveMap selectedCity={selectedCity} />
              </div>
            </div>
          </motion.div>

          {/* Charts Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Charts selectedCity={selectedCity} />
          </motion.div>
        </motion.div>
      </main>

      <Footer />
    </div>
  )
}

export default Dashboard


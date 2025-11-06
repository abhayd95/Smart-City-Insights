import { motion, AnimatePresence } from 'framer-motion'
import MetricCard from './MetricCard'

const Sidebar = ({ metrics, isOpen = true, onClose }) => {
  const iconClass = 'w-6 h-6'

  const metricConfigs = [
    {
      title: 'Air Quality Index',
      key: 'aqi',
      unit: '',
      icon: (
        <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      color: 'text-blue-500',
      getStatus: (value) => {
        if (value <= 50) return { status: 'good', statusText: 'Good' }
        if (value <= 100) return { status: 'moderate', statusText: 'Moderate' }
        return { status: 'poor', statusText: 'Unhealthy' }
      },
    },
    {
      title: 'Traffic Congestion',
      key: 'traffic',
      unit: '%',
      icon: (
        <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
          />
        </svg>
      ),
      color: 'text-orange-500',
      getStatus: (value) => {
        if (value < 40) return { status: 'good', statusText: 'Low' }
        if (value < 70) return { status: 'moderate', statusText: 'Moderate' }
        return { status: 'poor', statusText: 'High' }
      },
    },
    {
      title: 'Public Safety Score',
      key: 'safety',
      unit: '/100',
      icon: (
        <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
      color: 'text-green-500',
      getStatus: (value) => {
        if (value >= 80) return { status: 'good', statusText: 'Excellent' }
        if (value >= 60) return { status: 'moderate', statusText: 'Good' }
        return { status: 'poor', statusText: 'Needs Improvement' }
      },
    },
    {
      title: 'Public Transport Usage',
      key: 'transport',
      unit: '%',
      icon: (
        <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
          />
        </svg>
      ),
      color: 'text-purple-500',
      getStatus: (value) => {
        if (value >= 60) return { status: 'good', statusText: 'High' }
        if (value >= 40) return { status: 'moderate', statusText: 'Moderate' }
        return { status: 'poor', statusText: 'Low' }
      },
    },
    {
      title: 'Population Density',
      key: 'population',
      unit: '/km²',
      icon: (
        <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
      color: 'text-indigo-500',
      getStatus: (value) => {
        if (value < 1000) return { status: 'good', statusText: 'Low' }
        if (value < 5000) return { status: 'moderate', statusText: 'Moderate' }
        return { status: 'poor', statusText: 'High' }
      },
    },
  ]

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ 
          x: isOpen ? 0 : -320
        }}
        transition={{ duration: 0.3, type: 'spring', damping: 25 }}
        className="fixed left-0 top-16 bottom-16 w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 overflow-y-auto p-6 z-50 lg:translate-x-0 lg:static"
      >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Live Metrics
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Real-time city data
              </p>
            </div>
            {onClose && (
              <button
                onClick={onClose}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          <div className="space-y-4">
            {metricConfigs.map((config, index) => {
              const value = metrics[config.key] || 0
              const { status, statusText } = config.getStatus(value)

              return (
                <MetricCard
                  key={config.key}
                  icon={config.icon}
                  title={config.title}
                  value={value}
                  unit={config.unit}
                  status={status}
                  statusText={statusText}
                  color={config.color}
                  delay={index * 0.1}
                />
              )
            })}
          </div>
        </motion.aside>
    </>
  )
}

export default Sidebar


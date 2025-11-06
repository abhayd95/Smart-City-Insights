import { motion } from 'framer-motion'

const MetricCard = ({ icon, title, value, unit, status, statusText, color, delay = 0 }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'good':
        return 'text-green-500'
      case 'moderate':
        return 'text-yellow-500'
      case 'poor':
        return 'text-red-500'
      default:
        return 'text-blue-500'
    }
  }

  const getBgColor = () => {
    switch (status) {
      case 'good':
        return 'bg-green-500/10 border-green-500/20'
      case 'moderate':
        return 'bg-yellow-500/10 border-yellow-500/20'
      case 'poor':
        return 'bg-red-500/10 border-red-500/20'
      default:
        return 'bg-blue-500/10 border-blue-500/20'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02, y: -5 }}
      className={`card-hover p-6 rounded-xl border-2 ${getBgColor()} backdrop-blur-sm`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-lg ${color} bg-opacity-20`}>
          {icon}
        </div>
        <span className={`text-sm font-semibold ${getStatusColor()}`}>
          {statusText}
        </span>
      </div>

      <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
        {title}
      </h3>

      <div className="flex items-baseline space-x-2">
        <span className="text-3xl font-bold text-gray-900 dark:text-white">
          {value}
        </span>
        {unit && (
          <span className="text-lg text-gray-600 dark:text-gray-400">
            {unit}
          </span>
        )}
      </div>

      {/* Gauge style for Traffic Congestion */}
      {title === 'Traffic Congestion' && (
        <div className="mt-4">
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${value}%` }}
              transition={{ duration: 1, delay: delay + 0.3 }}
              className={`h-2 rounded-full ${
                value < 40 ? 'bg-green-500' : value < 70 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
            />
          </div>
        </div>
      )}

      {/* Progress bar for Public Safety Score */}
      {title === 'Public Safety Score' && (
        <div className="mt-4">
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${value}%` }}
              transition={{ duration: 1, delay: delay + 0.3 }}
              className={`h-2 rounded-full ${
                value >= 80 ? 'bg-green-500' : value >= 60 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
            />
          </div>
        </div>
      )}
    </motion.div>
  )
}

export default MetricCard


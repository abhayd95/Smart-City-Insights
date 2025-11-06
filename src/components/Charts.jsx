import { useState, useEffect } from 'react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { motion } from 'framer-motion'

const Charts = ({ selectedCity }) => {
  const [weeklyData, setWeeklyData] = useState([])
  const [comparisonData, setComparisonData] = useState([])
  const [transportData, setTransportData] = useState([])

  // Generate mock weekly AQI data
  useEffect(() => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    const baseAQI = 80
    const data = days.map((day, index) => ({
      day,
      aqi: baseAQI + Math.floor(Math.random() * 40) - 20,
      traffic: 50 + Math.floor(Math.random() * 30),
    }))
    setWeeklyData(data)
  }, [])

  // Generate city comparison data
  useEffect(() => {
    const cities = ['Delhi', 'Mumbai', 'Bangalore']
    const data = cities.map((city) => ({
      city,
      aqi: 60 + Math.floor(Math.random() * 80),
      traffic: 40 + Math.floor(Math.random() * 40),
    }))
    setComparisonData(data)
  }, [])

  // Generate transport breakdown data
  useEffect(() => {
    const data = [
      { name: 'Metro', value: 35, color: '#3b82f6' }, // blue-500
      { name: 'Bus', value: 28, color: '#22c55e' }, // green-500
      { name: 'Taxi', value: 20, color: '#eab308' }, // yellow-500
      { name: 'Personal', value: 17, color: '#ef4444' }, // red-500
    ]
    setTransportData(data)
  }, [])

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setWeeklyData((prev) =>
        prev.map((item) => ({
          ...item,
          aqi: Math.max(0, Math.min(300, item.aqi + Math.floor(Math.random() * 6 - 3))),
        }))
      )
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 shadow-xl">
          <p className="text-white font-semibold mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: <span className="font-bold">{entry.value}</span>
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="space-y-6">
      {/* Weekly Trends Line Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-xl"
      >
        <h3 className="text-xl font-bold text-white mb-4 flex items-center">
          <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
          Weekly AQI Trends
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weeklyData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis
              dataKey="day"
              stroke="#9ca3af"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke="#9ca3af"
              style={{ fontSize: '12px' }}
              label={{ value: 'AQI', angle: -90, position: 'insideLeft', style: { fill: '#9ca3af' } }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ color: '#9ca3af' }}
              iconType="line"
            />
            <Line
              type="monotone"
              dataKey="aqi"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{ fill: '#3b82f6', r: 5 }}
              activeDot={{ r: 8 }}
              name="Air Quality Index"
              animationDuration={1000}
            />
            <Line
              type="monotone"
              dataKey="traffic"
              stroke="#eab308"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: '#eab308', r: 4 }}
              name="Traffic %"
              animationDuration={1000}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* City Comparison Bar Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-xl"
      >
        <h3 className="text-xl font-bold text-white mb-4 flex items-center">
          <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
          City Comparison
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={comparisonData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis
              dataKey="city"
              stroke="#9ca3af"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke="#9ca3af"
              style={{ fontSize: '12px' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ color: '#9ca3af' }}
            />
            <Bar
              dataKey="aqi"
              fill="#3b82f6"
              name="AQI"
              radius={[8, 8, 0, 0]}
              animationDuration={1000}
            >
              {comparisonData.map((entry, index) => (
                <Cell key={`cell-aqi-${index}`} fill="#3b82f6" />
              ))}
            </Bar>
            <Bar
              dataKey="traffic"
              fill="#eab308"
              name="Traffic %"
              radius={[8, 8, 0, 0]}
              animationDuration={1000}
            >
              {comparisonData.map((entry, index) => (
                <Cell key={`cell-traffic-${index}`} fill="#eab308" />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Transport Breakdown Pie Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-xl"
      >
        <h3 className="text-xl font-bold text-white mb-4 flex items-center">
          <span className="w-2 h-2 bg-purple-500 rounded-full mr-2 animate-pulse"></span>
          Transport Mode Breakdown
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={transportData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              animationDuration={1000}
            >
              {transportData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              content={<CustomTooltip />}
              formatter={(value) => [`${value}%`, 'Usage']}
            />
          </PieChart>
        </ResponsiveContainer>
        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-4 mt-4">
          {transportData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="flex items-center space-x-2"
            >
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: item.color, boxShadow: `0 0 10px ${item.color}` }}
              ></div>
              <span className="text-gray-300 text-sm">{item.name}: {item.value}%</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default Charts


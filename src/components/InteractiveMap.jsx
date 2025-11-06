import { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet'
import { motion } from 'framer-motion'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

// Custom marker icons with colors
const createCustomIcon = (color) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      width: 24px;
      height: 24px;
      background-color: ${color};
      border: 3px solid white;
      border-radius: 50%;
      box-shadow: 0 0 10px ${color}, 0 0 20px ${color};
      animation: pulse 2s infinite;
    "></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  })
}

// Component to handle map center updates
const MapController = ({ center, zoom }) => {
  const map = useMap()
  useEffect(() => {
    map.setView(center, zoom)
  }, [center, zoom, map])
  return null
}

const InteractiveMap = ({ selectedCity = 'Delhi' }) => {
  const [layers, setLayers] = useState({
    pollution: true,
    traffic: true,
    safety: true,
  })

  // City coordinates
  const cityCoords = {
    Mumbai: [19.0760, 72.8777],
    Delhi: [28.6139, 77.2090],
    Bangalore: [12.9716, 77.5946],
    Hyderabad: [17.3850, 78.4867],
    Chennai: [13.0827, 80.2707],
    Kolkata: [22.5726, 88.3639],
    Pune: [18.5204, 73.8567],
    Ahmedabad: [23.0225, 72.5714],
  }

  // Mock pollution hotspots data
  const pollutionHotspots = [
    { id: 1, lat: 28.6139, lng: 77.2090, aqi: 180, level: 'high', name: 'Connaught Place' },
    { id: 2, lat: 28.6239, lng: 77.2190, aqi: 95, level: 'medium', name: 'Karol Bagh' },
    { id: 3, lat: 28.6039, lng: 77.1990, aqi: 45, level: 'low', name: 'Lodi Garden' },
    { id: 4, lat: 28.6339, lng: 77.2290, aqi: 165, level: 'high', name: 'Paharganj' },
    { id: 5, lat: 28.5939, lng: 77.1890, aqi: 75, level: 'medium', name: 'India Gate' },
    { id: 6, lat: 28.6439, lng: 77.2390, aqi: 55, level: 'low', name: 'Rajpath' },
  ]

  // Mock traffic zones data
  const trafficZones = [
    { id: 1, lat: 28.6139, lng: 77.2090, congestion: 85, radius: 2000 },
    { id: 2, lat: 28.6239, lng: 77.2190, congestion: 65, radius: 1500 },
    { id: 3, lat: 28.6039, lng: 77.1990, congestion: 35, radius: 1200 },
    { id: 4, lat: 28.6339, lng: 77.2290, congestion: 90, radius: 1800 },
    { id: 5, lat: 28.5939, lng: 77.1890, congestion: 45, radius: 1000 },
  ]

  // Mock safety zones data
  const safetyZones = [
    { id: 1, lat: 28.6139, lng: 77.2090, score: 75, radius: 1500 },
    { id: 2, lat: 28.6239, lng: 77.2190, score: 85, radius: 1200 },
    { id: 3, lat: 28.6039, lng: 77.1990, score: 95, radius: 2000 },
    { id: 4, lat: 28.6339, lng: 77.2290, score: 60, radius: 1000 },
  ]

  const getPollutionColor = (level) => {
    switch (level) {
      case 'high':
        return '#ef4444' // red-500
      case 'medium':
        return '#eab308' // yellow-500
      case 'low':
        return '#22c55e' // green-500
      default:
        return '#6b7280'
    }
  }

  const getTrafficColor = (congestion) => {
    if (congestion >= 70) return '#ef4444' // red
    if (congestion >= 40) return '#eab308' // yellow
    return '#22c55e' // green
  }

  const getSafetyColor = (score) => {
    if (score >= 80) return '#22c55e' // green
    if (score >= 60) return '#eab308' // yellow
    return '#ef4444' // red
  }

  const toggleLayer = (layerName) => {
    setLayers((prev) => ({
      ...prev,
      [layerName]: !prev[layerName],
    }))
  }

  const center = cityCoords[selectedCity] || cityCoords.Delhi

  return (
    <div className="relative w-full h-full min-h-[500px] rounded-xl overflow-hidden border border-gray-700 shadow-2xl">
      {/* Layer Toggle Buttons */}
      <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => toggleLayer('pollution')}
          className={`px-4 py-2 rounded-lg font-semibold text-sm shadow-lg backdrop-blur-sm transition-all ${
            layers.pollution
              ? 'bg-red-500/90 text-white border-2 border-red-400 shadow-red-500/50'
              : 'bg-gray-800/90 text-gray-300 border-2 border-gray-600'
          }`}
        >
          {layers.pollution ? '●' : '○'} Pollution
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => toggleLayer('traffic')}
          className={`px-4 py-2 rounded-lg font-semibold text-sm shadow-lg backdrop-blur-sm transition-all ${
            layers.traffic
              ? 'bg-orange-500/90 text-white border-2 border-orange-400 shadow-orange-500/50'
              : 'bg-gray-800/90 text-gray-300 border-2 border-gray-600'
          }`}
        >
          {layers.traffic ? '●' : '○'} Traffic
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => toggleLayer('safety')}
          className={`px-4 py-2 rounded-lg font-semibold text-sm shadow-lg backdrop-blur-sm transition-all ${
            layers.safety
              ? 'bg-green-500/90 text-white border-2 border-green-400 shadow-green-500/50'
              : 'bg-gray-800/90 text-gray-300 border-2 border-gray-600'
          }`}
        >
          {layers.safety ? '●' : '○'} Safety
        </motion.button>
      </div>

      {/* Map Container */}
      <MapContainer
        center={center}
        zoom={12}
        style={{ height: '100%', width: '100%', zIndex: 1 }}
        className="dark-map"
      >
        <MapController center={center} zoom={12} />
        
        {/* Dark theme tile layer */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Pollution Markers */}
        {layers.pollution &&
          pollutionHotspots.map((spot) => (
            <Marker
              key={spot.id}
              position={[spot.lat, spot.lng]}
              icon={createCustomIcon(getPollutionColor(spot.level))}
            >
              <Popup className="custom-popup">
                <div className="p-2 min-w-[200px]">
                  <h3 className="font-bold text-lg mb-2 text-gray-900">{spot.name}</h3>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">AQI:</span>
                      <span className={`font-bold ${
                        spot.level === 'high' ? 'text-red-600' :
                        spot.level === 'medium' ? 'text-yellow-600' : 'text-green-600'
                      }`}>
                        {spot.aqi}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Level:</span>
                      <span className={`font-semibold capitalize ${
                        spot.level === 'high' ? 'text-red-600' :
                        spot.level === 'medium' ? 'text-yellow-600' : 'text-green-600'
                      }`}>
                        {spot.level}
                      </span>
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}

        {/* Traffic Zones (Heatmap style circles) */}
        {layers.traffic &&
          trafficZones.map((zone) => (
            <Circle
              key={zone.id}
              center={[zone.lat, zone.lng]}
              radius={zone.radius}
              pathOptions={{
                color: getTrafficColor(zone.congestion),
                fillColor: getTrafficColor(zone.congestion),
                fillOpacity: 0.3,
                weight: 2,
              }}
            >
              <Popup>
                <div className="p-2 min-w-[200px]">
                  <h3 className="font-bold text-lg mb-2 text-gray-900">Traffic Zone</h3>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Congestion:</span>
                      <span className={`font-bold ${
                        zone.congestion >= 70 ? 'text-red-600' :
                        zone.congestion >= 40 ? 'text-yellow-600' : 'text-green-600'
                      }`}>
                        {zone.congestion}%
                      </span>
                    </div>
                  </div>
                </div>
              </Popup>
            </Circle>
          ))}

        {/* Safety Zones */}
        {layers.safety &&
          safetyZones.map((zone) => (
            <Circle
              key={zone.id}
              center={[zone.lat, zone.lng]}
              radius={zone.radius}
              pathOptions={{
                color: getSafetyColor(zone.score),
                fillColor: getSafetyColor(zone.score),
                fillOpacity: 0.2,
                weight: 2,
                dashArray: '10, 5',
              }}
            >
              <Popup>
                <div className="p-2 min-w-[200px]">
                  <h3 className="font-bold text-lg mb-2 text-gray-900">Safety Zone</h3>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Safety Score:</span>
                      <span className={`font-bold ${
                        zone.score >= 80 ? 'text-green-600' :
                        zone.score >= 60 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {zone.score}/100
                      </span>
                    </div>
                  </div>
                </div>
              </Popup>
            </Circle>
          ))}
      </MapContainer>

      {/* Custom CSS for map styling */}
      <style>{`
        .dark-map {
          filter: brightness(0.8) contrast(1.2);
        }
        .custom-popup .leaflet-popup-content-wrapper {
          background: white;
          border-radius: 8px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.1);
          }
        }
      `}</style>
    </div>
  )
}

export default InteractiveMap


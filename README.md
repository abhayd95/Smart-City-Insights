# Smart City Insights - City Pulse

A modern React dashboard for viewing real-time smart city data and insights.

## Features

- 🏙️ City selection and real-time data visualization
- 📊 Live metric cards (AQI, Traffic, Safety, Transport, Population)
- 🌓 Dark/Light mode toggle
- 🌐 Multi-language support (English/Hindi)
- 📱 Responsive design
- ✨ Smooth animations with Framer Motion
- 🗺️ Ready for Leaflet maps integration
- 📈 Ready for Recharts integration

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Routing
- **Framer Motion** - Animations
- **Axios** - HTTP client
- **Recharts** - Charts (ready to use)
- **Leaflet** - Maps (ready to use)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Project Structure

```
src/
├── components/      # Reusable components
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   ├── MetricCard.jsx
│   └── Footer.jsx
├── pages/          # Page components
│   ├── Home.jsx
│   └── Dashboard.jsx
├── hooks/          # Custom React hooks
│   └── useTheme.js
├── utils/          # Utility functions
└── styles/         # Global styles
    └── index.css
```

## Usage

The dashboard displays real-time metrics for selected cities. Use the city selector in the navbar to switch between different cities. The sidebar shows live updates for:

- Air Quality Index (AQI)
- Traffic Congestion
- Public Safety Score
- Public Transport Usage
- Population Density

## License

MIT


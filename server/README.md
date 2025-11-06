# Smart City Insights - Backend Server

Node.js + Express.js backend server with MySQL database for Smart City Insights application.

## Features

- ✅ Express.js RESTful API
- ✅ MySQL database with connection pooling
- ✅ JWT authentication
- ✅ CORS support
- ✅ Error handling middleware
- ✅ Request logging
- ✅ Graceful shutdown
- ✅ Environment variable configuration

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Update `.env` with your database credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=smart_city_db
PORT=5000
JWT_SECRET=your_secret_key
```

4. Set up the database:
```bash
mysql -u root -p < database/schema.sql
```

## Running the Server

### Development Mode (with nodemon)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

## API Endpoints

### Health Check
- `GET /api/health` - Server health check
- `GET /api/db-test` - Database connection test

### Cities
- `GET /api/cities` - Get all cities
- `GET /api/cities/:id` - Get city by ID
- `GET /api/cities/:id/metrics` - Get city metrics

### Metrics
- `GET /api/metrics` - Get all metrics
- `GET /api/metrics/city/:cityId` - Get metrics by city
- `POST /api/metrics` - Create new metric entry

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

## Project Structure

```
server/
├── config/
│   └── database.js          # Database configuration
├── controllers/
│   └── authController.js    # Authentication logic
├── middleware/
│   ├── auth.js              # JWT authentication
│   ├── errorHandler.js      # Error handling
│   └── logger.js            # Request logging
├── models/                  # Database models (if needed)
├── routes/
│   ├── auth.js              # Auth routes
│   ├── cities.js            # City routes
│   ├── health.js             # Health check routes
│   └── metrics.js           # Metrics routes
├── database/
│   └── schema.sql           # Database schema
├── .env.example             # Environment variables template
├── .gitignore
├── package.json
├── README.md
└── server.js                # Main server file
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| DB_HOST | Database host | localhost |
| DB_USER | Database user | root |
| DB_PASSWORD | Database password | - |
| DB_NAME | Database name | smart_city_db |
| DB_PORT | Database port | 3306 |
| PORT | Server port | 5000 |
| NODE_ENV | Environment | development |
| JWT_SECRET | JWT secret key | - |
| JWT_EXPIRE | JWT expiration | 7d |
| CORS_ORIGIN | CORS origin | http://localhost:5173 |

## Database Schema

The database includes the following tables:
- `users` - User accounts
- `cities` - City information
- `city_metrics` - Real-time city metrics
- `pollution_hotspots` - Pollution hotspot locations
- `traffic_zones` - Traffic zone data

## Error Handling

The server includes comprehensive error handling:
- Database connection errors
- MySQL query errors
- JWT authentication errors
- Validation errors
- 404 route not found

## Security

- Password hashing with bcryptjs
- JWT token authentication
- CORS configuration
- SQL injection prevention (parameterized queries)

## License

ISC


#!/bin/bash

# Deployment Script for Smart City Insights
# Usage: ./deploy.sh [production|staging]

set -e # Exit on error

ENVIRONMENT=${1:-production}
PROJECT_DIR="/var/www/smart-city-insights"
SERVER_DIR="$PROJECT_DIR/server"

echo "🚀 Starting deployment for $ENVIRONMENT environment..."

# Navigate to server directory
cd $SERVER_DIR

# Pull latest code
echo "📥 Pulling latest code..."
git pull origin main

# Install dependencies
echo "📦 Installing dependencies..."
npm ci --production

# Run database migrations (if any)
echo "🗄️  Running database migrations..."
# Add migration commands here if needed

# Restart PM2
echo "🔄 Restarting application..."
pm2 reload ecosystem.config.js --env $ENVIRONMENT

# Check status
echo "✅ Checking application status..."
pm2 status

# Test health endpoint
echo "🏥 Testing health endpoint..."
sleep 2
curl -f http://localhost:5000/api/health || exit 1

echo "✅ Deployment completed successfully!"


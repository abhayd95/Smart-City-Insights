# Quick Deployment Reference

## Frontend (Vercel - 5 minutes)

1. Push code to GitHub
2. Go to vercel.com → Import project
3. Set environment variable: `VITE_API_URL=https://api.yourdomain.com/api`
4. Deploy

## Backend (VPS - 30 minutes)

### 1. Server Setup
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install MySQL
sudo apt install mysql-server -y

# Install Nginx
sudo apt install nginx -y

# Install PM2
sudo npm install -g pm2
```

### 2. Deploy Application
```bash
# Clone repository
cd /var/www
sudo git clone https://github.com/yourusername/smart-city-insights.git
cd smart-city-insights/server

# Install dependencies
npm install --production

# Copy environment file
cp .env.production .env
# Edit .env with your values

# Start with PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### 3. Setup Database
```bash
# Create database
mysql -u root -p
CREATE DATABASE smart_city_db;
CREATE USER 'smartcity_user'@'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON smart_city_db.* TO 'smartcity_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;

# Import schema
mysql -u smartcity_user -p smart_city_db < database/schema_complete.sql
```

### 4. Configure Nginx
```bash
# Copy config
sudo cp nginx/smart-city-insights.conf /etc/nginx/sites-available/
sudo ln -s /etc/nginx/sites-available/smart-city-insights.conf /etc/nginx/sites-enabled/

# Edit config with your domain
sudo nano /etc/nginx/sites-available/smart-city-insights.conf

# Test and reload
sudo nginx -t
sudo systemctl reload nginx
```

### 5. Setup SSL
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Get certificate
sudo certbot --nginx -d yourdomain.com -d api.yourdomain.com
```

## Verify Deployment

```bash
# Check PM2
pm2 status

# Check Nginx
sudo systemctl status nginx

# Test API
curl https://api.yourdomain.com/api/health

# Check logs
pm2 logs
```

## Common Commands

```bash
# Restart application
pm2 restart smart-city-api

# View logs
pm2 logs

# Monitor
pm2 monit

# Stop application
pm2 stop smart-city-api

# Reload Nginx
sudo systemctl reload nginx

# Check Nginx config
sudo nginx -t
```


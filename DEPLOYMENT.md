# Smart City Insights - Deployment Guide

Complete deployment guide for production environment.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Frontend Deployment](#frontend-deployment)
3. [Backend Deployment](#backend-deployment)
4. [Database Setup](#database-setup)
5. [Performance Optimization](#performance-optimization)
6. [Security Checklist](#security-checklist)
7. [Monitoring & Testing](#monitoring--testing)
8. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Tools
- Node.js 18+ and npm
- MySQL 8.0+
- Git
- PM2 (for process management)
- Nginx (for reverse proxy)
- SSL certificate (Let's Encrypt)

### Server Requirements
- **Minimum**: 2GB RAM, 2 CPU cores, 20GB storage
- **Recommended**: 4GB RAM, 4 CPU cores, 50GB storage
- Ubuntu 20.04+ or similar Linux distribution

---

## Frontend Deployment

### Option 1: Vercel (Recommended)

1. **Connect Repository:**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Select the project root

2. **Configure Build Settings:**
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

3. **Environment Variables:**
   ```
   VITE_API_URL=https://api.yourdomain.com/api
   ```

4. **Deploy:**
   - Click "Deploy"
   - Vercel automatically builds and deploys

### Option 2: Netlify

1. **Connect Repository:**
   - Go to [netlify.com](https://netlify.com)
   - Connect GitHub repository

2. **Build Settings:**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Base directory: (root)

3. **Environment Variables:**
   - Add `VITE_API_URL` in Site settings

4. **Deploy:**
   - Automatic deployment on push

### Option 3: Traditional Hosting (cPanel)

1. **Build Locally:**
   ```bash
   npm run build
   ```

2. **Upload Files:**
   - Upload `dist/` folder contents to `public_html/`
   - Upload via FTP or cPanel File Manager

3. **Configure .htaccess:**
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

---

## Backend Deployment

### Step 1: Server Setup

1. **Update System:**
   ```bash
   sudo apt update && sudo apt upgrade -y
   ```

2. **Install Node.js:**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt install -y nodejs
   ```

3. **Install MySQL:**
   ```bash
   sudo apt install mysql-server -y
   sudo mysql_secure_installation
   ```

4. **Install Nginx:**
   ```bash
   sudo apt install nginx -y
   ```

5. **Install PM2:**
   ```bash
   sudo npm install -g pm2
   ```

### Step 2: Clone and Setup Project

```bash
# Clone repository
cd /var/www
sudo git clone https://github.com/yourusername/smart-city-insights.git
cd smart-city-insights/server

# Install dependencies
npm install --production

# Create .env file
sudo nano .env
```

### Step 3: Configure Environment Variables

See `server/.env.production` for production configuration.

### Step 4: Database Setup

```bash
# Create database
mysql -u root -p
CREATE DATABASE smart_city_db;
CREATE USER 'smartcity_user'@'localhost' IDENTIFIED BY 'strong_password';
GRANT ALL PRIVILEGES ON smart_city_db.* TO 'smartcity_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;

# Import database
mysql -u smartcity_user -p smart_city_db < database/schema_complete.sql
```

### Step 5: Start Application with PM2

```bash
cd /var/www/smart-city-insights/server
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### Step 6: Configure Nginx

See `nginx/smart-city-insights.conf` for configuration.

```bash
# Copy configuration
sudo cp nginx/smart-city-insights.conf /etc/nginx/sites-available/
sudo ln -s /etc/nginx/sites-available/smart-city-insights.conf /etc/nginx/sites-enabled/

# Test and reload
sudo nginx -t
sudo systemctl reload nginx
```

### Step 7: Setup SSL with Let's Encrypt

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Get certificate
sudo certbot --nginx -d yourdomain.com -d api.yourdomain.com

# Auto-renewal
sudo certbot renew --dry-run
```

---

## Database Setup

### Export Database

```bash
# Export database
mysqldump -u root -p smart_city_db > backup_$(date +%Y%m%d).sql

# Compress
gzip backup_$(date +%Y%m%d).sql
```

### Import Database

```bash
# Uncompress
gunzip backup_20240115.sql.gz

# Import
mysql -u smartcity_user -p smart_city_db < backup_20240115.sql
```

### Automated Backups

Create backup script (`/usr/local/bin/backup-db.sh`):

```bash
#!/bin/bash
BACKUP_DIR="/var/backups/mysql"
DATE=$(date +%Y%m%d_%H%M%S)
DB_NAME="smart_city_db"
DB_USER="smartcity_user"
DB_PASS="your_password"

mkdir -p $BACKUP_DIR
mysqldump -u $DB_USER -p$DB_PASS $DB_NAME | gzip > $BACKUP_DIR/backup_$DATE.sql.gz

# Keep only last 7 days
find $BACKUP_DIR -name "backup_*.sql.gz" -mtime +7 -delete
```

Make executable and add to cron:
```bash
chmod +x /usr/local/bin/backup-db.sh
crontab -e
# Add: 0 2 * * * /usr/local/bin/backup-db.sh
```

---

## Performance Optimization

### Frontend Optimization

1. **Build Optimization:**
   ```bash
   npm run build
   # Vite automatically minifies and optimizes
   ```

2. **Code Splitting:**
   - Already configured in Vite
   - Routes are lazy-loaded

3. **Image Optimization:**
   - Use WebP format
   - Implement lazy loading for images

### Backend Optimization

1. **Enable Compression:**
   ```javascript
   // Already in server.js
   app.use(express.json())
   ```

2. **Query Optimization:**
   - Use indexes (already configured)
   - Implement connection pooling (already done)

3. **Caching:**
   - Response caching in API service
   - Redis for session storage (optional)

### Database Optimization

1. **Indexes:**
   - Already configured in schema
   - Monitor slow queries

2. **Query Optimization:**
   ```sql
   -- Enable slow query log
   SET GLOBAL slow_query_log = 'ON';
   SET GLOBAL long_query_time = 2;
   ```

---

## Security Checklist

### ✅ Completed
- [x] Input validation in all controllers
- [x] SQL injection prevention (parameterized queries)
- [x] JWT authentication
- [x] Password hashing with bcrypt
- [x] CORS configuration
- [x] Error handling without exposing sensitive info

### 🔒 Production Checklist

- [ ] Remove console.log statements
- [ ] Set secure environment variables
- [ ] Enable HTTPS only
- [ ] Implement rate limiting
- [ ] Set up firewall rules
- [ ] Regular security updates
- [ ] Database user with minimal privileges
- [ ] Regular backups
- [ ] Monitor logs for suspicious activity

### Rate Limiting

Install express-rate-limit:
```bash
npm install express-rate-limit
```

Add to server.js:
```javascript
const rateLimit = require('express-rate-limit')

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
})

app.use('/api/', limiter)
```

---

## Monitoring & Testing

### Error Tracking (Sentry)

1. **Install Sentry:**
   ```bash
   npm install @sentry/react @sentry/tracing
   ```

2. **Configure in main.jsx:**
   ```javascript
   import * as Sentry from "@sentry/react"
   
   Sentry.init({
     dsn: "your-sentry-dsn",
     integrations: [new Sentry.BrowserTracing()],
     tracesSampleRate: 1.0,
   })
   ```

### PM2 Monitoring

```bash
# Monitor processes
pm2 monit

# View logs
pm2 logs

# View process info
pm2 status
```

### Health Checks

API health endpoint: `GET /api/health`

Monitor with:
```bash
curl https://api.yourdomain.com/api/health
```

---

## Troubleshooting

### Common Issues

1. **Port already in use:**
   ```bash
   sudo lsof -i :5000
   sudo kill -9 <PID>
   ```

2. **Database connection failed:**
   - Check MySQL is running: `sudo systemctl status mysql`
   - Verify credentials in .env
   - Check firewall rules

3. **PM2 process not starting:**
   ```bash
   pm2 logs
   pm2 delete all
   pm2 start ecosystem.config.js
   ```

4. **Nginx 502 Bad Gateway:**
   - Check PM2 is running: `pm2 status`
   - Verify API is accessible: `curl http://localhost:5000/api/health`
   - Check Nginx error logs: `sudo tail -f /var/log/nginx/error.log`

---

## Post-Deployment Checklist

- [ ] All environment variables set
- [ ] Database imported and tested
- [ ] SSL certificate installed
- [ ] PM2 process running
- [ ] Nginx configured and running
- [ ] Frontend deployed and accessible
- [ ] API endpoints responding
- [ ] Health check passing
- [ ] Backups configured
- [ ] Monitoring set up
- [ ] Error tracking configured
- [ ] Rate limiting enabled
- [ ] Security headers configured

---

## Rollback Procedure

If deployment fails:

1. **Frontend:**
   - Revert to previous deployment in Vercel/Netlify
   - Or restore from backup

2. **Backend:**
   ```bash
   pm2 stop all
   git checkout previous-commit
   npm install
   pm2 restart all
   ```

3. **Database:**
   ```bash
   mysql -u smartcity_user -p smart_city_db < backup.sql
   ```

---

## Support

For issues or questions, check:
- Server logs: `pm2 logs`
- Nginx logs: `/var/log/nginx/`
- Application logs: Check server logs directory


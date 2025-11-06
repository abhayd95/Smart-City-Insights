# Smart City Insights - Deployment Checklist

## Pre-Deployment

### Code Preparation
- [ ] Remove all `console.log` statements
- [ ] Remove debug code and comments
- [ ] Update version numbers
- [ ] Review and update documentation
- [ ] Run linter and fix all errors
- [ ] Run tests (if available)
- [ ] Review security vulnerabilities: `npm audit`

### Environment Configuration
- [ ] Create production `.env` file
- [ ] Set secure JWT secret (min 32 characters)
- [ ] Configure database credentials
- [ ] Set CORS origin to production domain
- [ ] Disable debug mode
- [ ] Set NODE_ENV=production

### Database
- [ ] Export production database schema
- [ ] Test database migrations
- [ ] Create database backup
- [ ] Verify database indexes
- [ ] Test database connection

---

## Frontend Deployment

### Build
- [ ] Run `npm run build`
- [ ] Verify build output in `dist/` folder
- [ ] Test build locally
- [ ] Check bundle sizes
- [ ] Verify all assets are included

### Deployment Platform
- [ ] Connect GitHub repository
- [ ] Configure build settings
- [ ] Set environment variables
- [ ] Configure custom domain
- [ ] Set up SSL certificate
- [ ] Test deployment

### Post-Deployment
- [ ] Verify frontend loads correctly
- [ ] Test all routes
- [ ] Check API connectivity
- [ ] Verify images and assets load
- [ ] Test on mobile devices

---

## Backend Deployment

### Server Setup
- [ ] Provision server (VPS/Cloud)
- [ ] Update system packages
- [ ] Install Node.js 18+
- [ ] Install MySQL 8.0+
- [ ] Install Nginx
- [ ] Install PM2
- [ ] Configure firewall (UFW)

### Application Setup
- [ ] Clone repository
- [ ] Install dependencies: `npm ci --production`
- [ ] Create `.env` file with production values
- [ ] Set file permissions
- [ ] Create logs directory
- [ ] Configure PM2 ecosystem

### Database Setup
- [ ] Create database
- [ ] Create database user
- [ ] Set database permissions
- [ ] Import schema
- [ ] Import initial data
- [ ] Test database connection
- [ ] Set up automated backups

### Nginx Configuration
- [ ] Create Nginx config file
- [ ] Test configuration: `nginx -t`
- [ ] Enable site configuration
- [ ] Reload Nginx
- [ ] Verify reverse proxy works

### SSL Certificate
- [ ] Install Certbot
- [ ] Obtain SSL certificate
- [ ] Configure auto-renewal
- [ ] Test SSL certificate
- [ ] Verify HTTPS redirect

### PM2 Setup
- [ ] Start application: `pm2 start ecosystem.config.js`
- [ ] Save PM2 configuration: `pm2 save`
- [ ] Set up PM2 startup: `pm2 startup`
- [ ] Verify application is running
- [ ] Check PM2 logs

---

## Security

### Application Security
- [ ] Enable rate limiting
- [ ] Remove console logs
- [ ] Validate all inputs
- [ ] Sanitize database inputs
- [ ] Use HTTPS only
- [ ] Set secure headers
- [ ] Configure CORS properly
- [ ] Use strong JWT secret
- [ ] Enable password complexity

### Server Security
- [ ] Configure firewall rules
- [ ] Disable root SSH login
- [ ] Set up SSH keys
- [ ] Update all packages
- [ ] Configure fail2ban
- [ ] Set up intrusion detection
- [ ] Regular security audits

### Database Security
- [ ] Use strong database password
- [ ] Limit database user privileges
- [ ] Disable remote root login
- [ ] Enable MySQL SSL
- [ ] Regular database backups
- [ ] Test backup restoration

---

## Performance

### Frontend
- [ ] Enable gzip compression
- [ ] Configure browser caching
- [ ] Optimize images
- [ ] Minify CSS/JS
- [ ] Enable CDN (optional)
- [ ] Test page load speed

### Backend
- [ ] Enable response compression
- [ ] Configure connection pooling
- [ ] Optimize database queries
- [ ] Enable query caching
- [ ] Monitor memory usage
- [ ] Set up load balancing (if needed)

### Database
- [ ] Verify indexes are created
- [ ] Analyze slow queries
- [ ] Optimize table structures
- [ ] Configure query cache
- [ ] Monitor database performance

---

## Monitoring

### Application Monitoring
- [ ] Set up PM2 monitoring
- [ ] Configure error tracking (Sentry)
- [ ] Set up uptime monitoring
- [ ] Configure log aggregation
- [ ] Set up alerts

### Server Monitoring
- [ ] Monitor CPU usage
- [ ] Monitor memory usage
- [ ] Monitor disk space
- [ ] Monitor network traffic
- [ ] Set up server alerts

### Database Monitoring
- [ ] Monitor database connections
- [ ] Monitor slow queries
- [ ] Monitor database size
- [ ] Set up database alerts

---

## Testing

### Functional Testing
- [ ] Test all API endpoints
- [ ] Test authentication flow
- [ ] Test data retrieval
- [ ] Test data submission
- [ ] Test error handling

### Performance Testing
- [ ] Load testing
- [ ] Stress testing
- [ ] Response time testing
- [ ] Database query performance

### Security Testing
- [ ] Test authentication
- [ ] Test authorization
- [ ] Test input validation
- [ ] Test SQL injection prevention
- [ ] Test XSS prevention

---

## Documentation

- [ ] Update API documentation
- [ ] Document environment variables
- [ ] Document deployment process
- [ ] Create runbook for common issues
- [ ] Document rollback procedure

---

## Post-Deployment

### Verification
- [ ] All endpoints responding
- [ ] Database queries working
- [ ] Authentication working
- [ ] Frontend-backend communication
- [ ] SSL certificate valid
- [ ] No console errors
- [ ] Performance acceptable

### Monitoring
- [ ] Check application logs
- [ ] Check server logs
- [ ] Check error tracking
- [ ] Monitor performance metrics
- [ ] Check backup status

### Communication
- [ ] Notify team of deployment
- [ ] Update status page (if applicable)
- [ ] Document any issues
- [ ] Schedule follow-up review

---

## Rollback Plan

If deployment fails:

1. **Frontend:**
   - Revert to previous deployment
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
   mysql -u user -p database < backup.sql
   ```

---

## Emergency Contacts

- **DevOps Team:** [contact]
- **Database Admin:** [contact]
- **Security Team:** [contact]

---

## Notes

- Keep this checklist updated
- Review before each deployment
- Document any issues encountered
- Update procedures as needed


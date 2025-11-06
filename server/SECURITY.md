# Security Hardening Guide

## Production Security Checklist

### 1. Environment Variables
- [ ] Use strong, unique passwords (min 16 characters)
- [ ] Use complex JWT secret (min 32 characters, random)
- [ ] Never commit `.env` files to Git
- [ ] Rotate secrets regularly
- [ ] Use different credentials for dev/staging/production

### 2. Database Security
- [ ] Create dedicated database user (not root)
- [ ] Grant minimum required privileges
- [ ] Use strong database passwords
- [ ] Enable SSL for database connections
- [ ] Restrict database access to localhost only
- [ ] Regular security updates

### 3. Application Security
- [ ] Remove all `console.log` statements
- [ ] Enable rate limiting (already configured)
- [ ] Validate all inputs (already implemented)
- [ ] Sanitize database inputs (parameterized queries)
- [ ] Use HTTPS only
- [ ] Set secure HTTP headers
- [ ] Implement CORS properly
- [ ] Use secure session management

### 4. Server Security
- [ ] Keep system updated: `sudo apt update && sudo apt upgrade`
- [ ] Configure firewall (UFW):
  ```bash
  sudo ufw allow 22/tcp  # SSH
  sudo ufw allow 80/tcp  # HTTP
  sudo ufw allow 443/tcp # HTTPS
  sudo ufw enable
  ```
- [ ] Disable root SSH login
- [ ] Use SSH keys instead of passwords
- [ ] Install fail2ban:
  ```bash
  sudo apt install fail2ban -y
  sudo systemctl enable fail2ban
  ```
- [ ] Regular security audits

### 5. Code Security
- [ ] Run `npm audit` regularly
- [ ] Update dependencies regularly
- [ ] Remove unused dependencies
- [ ] Review code for security vulnerabilities
- [ ] Use security linters

### 6. Monitoring
- [ ] Monitor error logs
- [ ] Set up intrusion detection
- [ ] Monitor failed login attempts
- [ ] Track suspicious activity
- [ ] Set up alerts for anomalies

## Security Headers

Already configured in Nginx:
- Strict-Transport-Security
- X-Frame-Options
- X-Content-Type-Options
- X-XSS-Protection
- Referrer-Policy
- Content-Security-Policy

## Rate Limiting

Already configured:
- General API: 100 requests per 15 minutes
- Auth endpoints: 5 requests per 15 minutes
- Upload endpoints: 10 requests per hour

## Regular Maintenance

1. **Weekly:**
   - Review error logs
   - Check security updates
   - Review access logs

2. **Monthly:**
   - Update dependencies
   - Security audit
   - Review user access

3. **Quarterly:**
   - Rotate secrets
   - Full security review
   - Penetration testing (if applicable)


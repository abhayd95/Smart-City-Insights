#!/bin/bash

# Database Backup Script
# Run daily via cron: 0 2 * * * /path/to/backup.sh

# Configuration
BACKUP_DIR="/var/backups/mysql/smart_city_db"
DATE=$(date +%Y%m%d_%H%M%S)
DB_NAME="smart_city_db"
DB_USER="smartcity_user"
DB_PASS="${DB_PASSWORD}" # From environment variable

# Create backup directory
mkdir -p $BACKUP_DIR

# Backup database
mysqldump -u $DB_USER -p$DB_PASS $DB_NAME | gzip > $BACKUP_DIR/backup_$DATE.sql.gz

# Check if backup was successful
if [ $? -eq 0 ]; then
    echo "Backup successful: backup_$DATE.sql.gz"
    
    # Keep only last 30 days of backups
    find $BACKUP_DIR -name "backup_*.sql.gz" -mtime +30 -delete
    
    # Optional: Upload to S3 or remote storage
    # aws s3 cp $BACKUP_DIR/backup_$DATE.sql.gz s3://your-bucket/backups/
else
    echo "Backup failed!" | mail -s "Database Backup Failed" admin@yourdomain.com
    exit 1
fi


# 📦 Deployment Guide - Production Ready Setup

## Table of Contents

1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [Environment Configuration](#environment-configuration)
3. [Docker Deployment](#docker-deployment)
4. [Cloud Providers](#cloud-providers)
5. [Database Setup](#database-setup)
6. [SSL & HTTPS](#ssl--https)
7. [Monitoring & Logging](#monitoring--logging)
8. [Scaling](#scaling)

## Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Database migrations completed
- [ ] SSL certificates obtained
- [ ] CDN configured (for static assets)
- [ ] Email service configured
- [ ] Redis cache setup
- [ ] Backup strategy in place
- [ ] Monitoring tools setup
- [ ] Rate limiting configured
- [ ] CORS configured correctly

## Environment Configuration

### Backend Production Environment

Create `backend/.env.production`:

```env
# Node Environment
NODE_ENV=production
PORT=3001

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/messaging-app?retryWrites=true&w=majority
MONGODB_POOL_SIZE=10

# JWT
JWT_SECRET=your_production_secret_key_minimum_32_characters_long_123456
JWT_EXPIRE=7d
JWT_REFRESH_EXPIRE=30d

# CORS
CORS_ORIGIN=https://yourdomain.com,https://www.yourdomain.com

# Redis
REDIS_URL=redis://:password@redis-host:6379/0
REDIS_CLUSTER=false

# Email Service (SendGrid/Gmail)
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=your_sendgrid_api_key
EMAIL_FROM=noreply@yourdomain.com

# AWS/Cloud Storage
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_REGION=us-east-1
S3_BUCKET=messaging-app-uploads

# Cloudinary (Media Upload)
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Twilio (SMS/Voice)
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=+1xxxxxxxxxx

# Rate Limiting
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX_REQUESTS=100

# Logging
LOG_LEVEL=info
LOG_FILE=/var/log/messaging-app/app.log

# Security
SESSION_SECRET=your_session_secret_key
ENCRYPTION_KEY=your_encryption_key_32_chars

# WebRTC STUN/TURN Servers
STUN_SERVERS=stun:stun.l.google.com:19302,stun:stun1.l.google.com:19302
TURN_SERVER=turn:turnserver.yourdomain.com:3478?transport=udp
TURN_USERNAME=turn_user
TURN_PASSWORD=turn_password
```

### Frontend Production Environment

Create `frontend/.env.production`:

```env
# API
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NEXT_PUBLIC_SOCKET_URL=https://api.yourdomain.com

# Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Sentry
NEXT_PUBLIC_SENTRY_DSN=https://xxxxx@xxxxx.ingest.sentry.io/xxxxx

# Feature Flags
NEXT_PUBLIC_ENABLE_E2E_ENCRYPTION=true
NEXT_PUBLIC_ENABLE_GROUP_CALLS=true
NEXT_PUBLIC_ENABLE_STORIES=true
```

## Docker Deployment

### Production Docker Compose

```yaml
version: "3.8"

services:
  mongodb:
    image: mongo:7.0
    container_name: messaging-mongodb
    restart: always
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: ${MONGODB_PASSWORD}
      MONGO_INITDB_DATABASE: messaging-app
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db
      - mongodb_config:/data/configdb
    networks:
      - messaging-network
    healthcheck:
      test: echo 'db.runCommand("ping").ok' | mongosh localhost:27017/test --quiet
      interval: 10s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    container_name: messaging-redis
    restart: always
    command: redis-server --requirepass ${REDIS_PASSWORD}
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    networks:
      - messaging-network
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 5s
      retries: 5

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    container_name: messaging-backend
    restart: always
    environment:
      NODE_ENV: production
      MONGODB_URI: mongodb://admin:${MONGODB_PASSWORD}@mongodb:27017/messaging-app
      REDIS_URL: redis://:${REDIS_PASSWORD}@redis:6379
      JWT_SECRET: ${JWT_SECRET}
      CORS_ORIGIN: ${CORS_ORIGIN}
    ports:
      - "3001:3001"
    depends_on:
      mongodb:
        condition: service_healthy
      redis:
        condition: service_healthy
    volumes:
      - ./backend/src:/app/src
      - backend_logs:/app/logs
    networks:
      - messaging-network
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3001/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    container_name: messaging-frontend
    restart: always
    environment:
      NEXT_PUBLIC_API_URL: ${NEXT_PUBLIC_API_URL}
      NEXT_PUBLIC_SOCKET_URL: ${NEXT_PUBLIC_SOCKET_URL}
    ports:
      - "3000:3000"
    depends_on:
      - backend
    networks:
      - messaging-network
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000"]
      interval: 30s
      timeout: 10s
      retries: 3

  nginx:
    image: nginx:latest
    container_name: messaging-nginx
    restart: always
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./ssl:/etc/nginx/ssl:ro
      - ./certbot/conf:/etc/letsencrypt:ro
      - ./certbot/www:/var/www/certbot:ro
    depends_on:
      - frontend
      - backend
    networks:
      - messaging-network

volumes:
  mongodb_data:
  mongodb_config:
  redis_data:
  backend_logs:

networks:
  messaging-network:
    driver: bridge
```

### Deploy with Docker Compose

```bash
# Create environment file
cp .env.example .env.production

# Edit with production values
nano .env.production

# Start services
docker-compose -f docker-compose.production.yml up -d

# View logs
docker-compose -f docker-compose.production.yml logs -f backend

# Stop services
docker-compose -f docker-compose.production.yml down
```

## Cloud Providers

### AWS Deployment

**Using Elastic Container Service (ECS):**

1. **Create ECR Repositories:**

```bash
aws ecr create-repository --repository-name messaging-app-backend
aws ecr create-repository --repository-name messaging-app-frontend
```

2. **Push Images:**

```bash
# Get login token
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin $ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com

# Tag and push
docker tag messaging-app-backend:latest $ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/messaging-app-backend:latest
docker push $ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/messaging-app-backend:latest
```

3. **Create ECS Cluster:**

```bash
aws ecs create-cluster --cluster-name messaging-app-cluster
```

### Vercel Deployment (Frontend)

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod

# Set environment variables
vercel env add NEXT_PUBLIC_API_URL
vercel env add NEXT_PUBLIC_SOCKET_URL

# Redeploy with variables
vercel --prod
```

### Railway Deployment (Backend)

1. Connect GitHub repository
2. Create new project
3. Add environment variables
4. Auto-deploy on push

### Heroku Deployment (Legacy)

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create messaging-app-backend

# Set environment variables
heroku config:set JWT_SECRET=xxxx -a messaging-app-backend

# Deploy
git push heroku main

# View logs
heroku logs --tail -a messaging-app-backend
```

## Database Setup

### MongoDB Atlas

1. **Create Free Tier Cluster:**
   - Go to mongodb.com/cloud
   - Create account
   - Create organization
   - Create free cluster (M0)

2. **Configure Network Access:**
   - IP Whitelist: 0.0.0.0/0 (for production, use specific IPs)
   - Create database user
   - Get connection string

3. **Connection String Format:**

```
mongodb+srv://username:password@cluster.mongodb.net/database?retryWrites=true&w=majority
```

4. **Backup Strategy:**

```bash
# Automated backups (24-hour backup cycle)
# Enable in Atlas UI → Backup → Enable Backup

# Manual backup
mongodump --uri="mongodb+srv://..." --out=./backup

# Restore
mongorestore --uri="mongodb+srv://..." ./backup
```

### Redis Cloud

1. **Create Free Database:**
   - Go to redis.com/cloud
   - Create account
   - Create free tier database (30MB)

2. **Connection:**

```
redis://default:password@endpoint:port
```

3. **Persistence:**

- Enable AOF (Append Only File)
- Daily backups

## SSL & HTTPS

### Let's Encrypt with Certbot

```bash
# Install certbot
sudo apt-get install certbot python3-certbot-nginx

# Generate certificate
sudo certbot certonly --standalone -d yourdomain.com -d www.yourdomain.com

# Auto-renewal
sudo certbot renew --dry-run

# Nginx configuration
server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    # SSL configuration
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # Headers
    add_header Strict-Transport-Security "max-age=31536000" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "DENY" always;
}
```

## Monitoring & Logging

### Application Monitoring (New Relic)

```bash
# Install New Relic
npm install newrelic

# Add to backend/src/index.ts (first line)
require('newrelic');
```

### Error Tracking (Sentry)

```bash
# Install Sentry
npm install @sentry/node

# Initialize in backend
import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
});
```

### Logging (Winston)

```bash
npm install winston

# Configure logger
import winston from 'winston';

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: '/var/log/messaging-app/error.log', level: 'error' }),
    new winston.transports.File({ filename: '/var/log/messaging-app/combined.log' }),
  ],
});
```

## Scaling

### Horizontal Scaling

1. **Load Balancing:**

```nginx
upstream backend {
    least_conn;
    server backend-1:3001;
    server backend-2:3001;
    server backend-3:3001;
}

server {
    listen 80;
    location /api {
        proxy_pass http://backend;
    }
}
```

2. **Database Sharding:**

- MongoDB replica sets
- Redis cluster
- Database read replicas

3. **CDN Configuration:**

```bash
# CloudFlare setup
# 1. Add domain to CloudFlare
# 2. Update nameservers
# 3. Configure cache rules
# 4. Enable auto-minify for CSS/JS
```

### Performance Optimization

1. **Caching Strategy:**

```typescript
// Cache user profiles (1 hour)
cache.set(`user:${userId}`, userData, 3600);

// Cache chat list (5 minutes)
cache.set(`chats:${userId}`, chats, 300);

// Cache search results (10 minutes)
cache.set(`search:${query}`, results, 600);
```

2. **Database Optimization:**

```javascript
// Index optimization
db.chats.createIndex({ participants: 1, lastMessageTime: -1 });
db.messages.createIndex({ chatId: 1, createdAt: -1 });

// Aggregation pipeline
db.messages.aggregate([
  { $match: { chatId: ObjectId(chatId) } },
  { $sort: { createdAt: -1 } },
  { $limit: 50 },
  { $lookup: { from: "users", ... } }
]);
```

---

## Maintenance

### Regular Tasks

- [ ] Monitor disk space daily
- [ ] Review error logs weekly
- [ ] Update dependencies monthly
- [ ] Backup database daily
- [ ] Test disaster recovery quarterly
- [ ] Update SSL certificates (auto-renewal)
- [ ] Review security logs

### Emergency Recovery

```bash
# Database recovery
mongorestore --uri="mongodb+srv://..." ./backup

# Clear cache
redis-cli FLUSHALL

# Restart services
docker-compose restart backend
docker-compose restart frontend
```

---

For more information, visit the [README.md](./README.md) and [QUICK_START.md](./QUICK_START.md)

# TAKSI Platform - Complete Deployment Guide

Complete guide for deploying TAKSI taxi aggregator platform to production.

## Table of Contents

1. [Backend Deployment](#backend-deployment)
2. [Admin Panel Deployment](#admin-panel-deployment)
3. [Database Setup](#database-setup)
4. [Environment Configuration](#environment-configuration)
5. [Verification & Testing](#verification--testing)
6. [Monitoring & Maintenance](#monitoring--maintenance)

---

## Backend Deployment

### Option 1: Deploy to Vercel (Recommended)

Vercel provides seamless Node.js deployment with automatic scaling.

#### Steps:

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Backend deployment"
   git push origin main
   ```

2. **Create Vercel Account** at https://vercel.com

3. **Import Project**
   - Connect GitHub repository
   - Select `/taksi_app/backend` as root directory
   - Click "Deploy"

4. **Configure Environment Variables**
   In Vercel project settings → Environment Variables:
   
   ```
   DATABASE_URL=postgresql://[user]:[password]@[host]:[port]/[database]
   JWT_SECRET=your-super-secret-jwt-key-min-32-chars
   YANDEX_API_KEY=your-yandex-maps-api-key
   SMS_API_KEY=your-sms-provider-api-key
   CORS_ORIGIN=https://admin.yourdomain.com,https://yourdomain.com
   NODE_ENV=production
   ```

5. **Vercel will automatically**:
   - Install dependencies
   - Run build command (`npm run build`)
   - Deploy to production
   - Provide HTTPS URL

### Option 2: Deploy to Railway

Railway offers managed PostgreSQL alongside your app.

1. Go to https://railway.app
2. Connect GitHub repository
3. Select backend directory
4. Add PostgreSQL plugin
5. Configure environment variables same as above
6. Deploy

### Option 3: Deploy to AWS/GCP

Use EC2, Cloud Run, or App Engine with managed databases.

---

## Admin Panel Deployment

### Web-Based Admin Panel

For web deployment:

1. **Build React app**:
   ```bash
   cd admin
   npm run react-build
   ```

2. **Deploy to Vercel/Netlify**:
   
   **Vercel**:
   ```bash
   npm i -g vercel
   vercel
   ```
   
   **Netlify**:
   ```bash
   npm i -g netlify-cli
   netlify deploy --prod --dir=build
   ```

3. **Configure environment**:
   ```
   REACT_APP_API_BASE_URL=https://your-backend.vercel.app/api
   REACT_APP_SOCKET_URL=https://your-backend.vercel.app
   ```

### Electron Desktop App

For distributable Windows/Mac/Linux app:

1. **Build Electron app**:
   ```bash
   cd admin
   npm run build-win  # Windows
   # or
   npm run electron-build  # All platforms
   ```

2. **Output files**:
   - Windows: `dist/*.exe` (installer)
   - macOS: `dist/*.dmg`
   - Linux: `dist/*.AppImage`

3. **Sign applications** (for production):
   - Windows: Code sign EXE files
   - macOS: Notarize app bundle
   - Linux: Sign with GPG key

4. **Distribute**:
   - Host installers on CDN
   - Create download page
   - Set up auto-update mechanism

---

## Database Setup

### PostgreSQL on Neon (Recommended)

1. **Create Neon account** at https://neon.tech
2. **Create project** with PostgreSQL 15+
3. **Get connection string**:
   ```
   postgresql://[user]:[password]@[host]/[database]
   ```
4. **Update DATABASE_URL** in Vercel env vars

### Run Database Migrations

After setting up database, run migrations:

```bash
# From backend directory
DATABASE_URL="postgresql://..." npm run db:migrate

# Seed initial data (optional)
DATABASE_URL="postgresql://..." npm run db:seed
```

### Backup Strategy

1. **Automated backups** (Neon handles this)
2. **Manual backups**:
   ```bash
   pg_dump $DATABASE_URL > backup.sql
   ```
3. **Backup retention**: Keep 30-day rolling backups

---

## Environment Configuration

### Backend Environment Variables

```env
# Database
DATABASE_URL=postgresql://user:pass@host:5432/taksi

# Server
PORT=3000
NODE_ENV=production
LOG_LEVEL=info

# JWT
JWT_SECRET=super-secret-key-min-32-characters

# External APIs
YANDEX_API_KEY=your-key
SMS_API_KEY=your-key

# CORS
CORS_ORIGIN=https://admin.domain.com,https://app.domain.com

# Redis (optional)
REDIS_URL=redis://host:6379

# Admin
ADMIN_SECRET=secret-key
```

### Admin Environment Variables

```env
# API Configuration
REACT_APP_API_BASE_URL=https://api.domain.com/api
REACT_APP_SOCKET_URL=https://api.domain.com

# Environment
REACT_APP_ENV=production

# App
REACT_APP_APP_NAME=TAKSI Admin
REACT_APP_VERSION=1.0.0

# Features
REACT_APP_ENABLE_DEMO_MODE=false
REACT_APP_ENABLE_ANALYTICS=true

# Theme
REACT_APP_THEME=dark
```

---

## Verification & Testing

### Verify Backend Deployment

1. **Check API health**:
   ```bash
   curl https://your-backend.vercel.app/api/health
   ```

2. **Test authentication**:
   ```bash
   curl -X POST https://your-backend.vercel.app/api/auth/admin-login \
     -H "Content-Type: application/json" \
     -d '{"email":"admin@taksi.com","password":"password123"}'
   ```

3. **Test database connection**:
   ```bash
   curl https://your-backend.vercel.app/api/admin/stats \
     -H "Authorization: Bearer $TOKEN"
   ```

### Verify Admin Panel

1. **Test login page** loads
2. **Verify API connectivity** from dashboard
3. **Check Socket.io connection** in browser console
4. **Test real-time updates**

### Performance Testing

1. **Load test with k6**:
   ```bash
   k6 run load-test.js
   ```

2. **Monitor metrics**:
   - API response time < 200ms
   - Socket.io latency < 100ms
   - Database query time < 100ms

---

## Monitoring & Maintenance

### Set Up Monitoring

1. **Vercel Analytics** (built-in):
   - Response times
   - Error rates
   - Function logs

2. **Application Monitoring**:
   - Sentry for error tracking
   - DataDog for metrics
   - LogRocket for session replay

3. **Database Monitoring**:
   - Query performance
   - Connection count
   - Storage usage

### Regular Maintenance

**Daily**:
- Check error logs
- Monitor API response times
- Verify database health

**Weekly**:
- Review analytics
- Check for security updates
- Performance optimization

**Monthly**:
- Database maintenance
- Dependency updates
- Security audit
- Disaster recovery test

### Backup & Recovery

**Backup Schedule**:
- Automated: Daily
- Manual: Weekly
- Retention: 30 days

**Recovery Procedure**:
1. Download backup from Neon
2. Create new PostgreSQL instance
3. Restore backup: `psql < backup.sql`
4. Update DATABASE_URL
5. Redeploy application

### Security Checklist

- [ ] JWT_SECRET is strong (32+ chars, random)
- [ ] CORS_ORIGIN is restricted
- [ ] HTTPS is enabled
- [ ] Environment variables are not in code
- [ ] Database credentials are secure
- [ ] API rate limiting is configured
- [ ] SQL injection prevention enabled
- [ ] CORS headers are correct
- [ ] SSL/TLS certificates valid
- [ ] Admin access is logged

---

## Troubleshooting

### Common Issues

#### 502 Bad Gateway
- Check backend is running
- Verify DATABASE_URL is correct
- Check backend logs: `vercel logs`

#### CORS Errors
- Update CORS_ORIGIN in environment
- Restart backend deployment
- Clear browser cache

#### Socket.io Connection Failed
- Verify REACT_APP_SOCKET_URL
- Check backend Socket.io config
- Firewall may block WebSocket

#### Database Connection Timeout
- Verify CONNECTION_STRING is correct
- Check database is accessible
- Review firewall rules
- Verify credentials

### Enable Debug Logging

```env
LOG_LEVEL=debug
NODE_DEBUG=socket.io:*
REACT_APP_DEBUG=true
```

---

## Scaling & Performance

### For 10K+ Users

1. **Database**:
   - Use managed PostgreSQL with auto-scaling
   - Add read replicas
   - Enable connection pooling

2. **Backend**:
   - Vercel serverless handles scaling
   - Configure max duration: 60s
   - Add caching layer (Redis)

3. **Admin Panel**:
   - CDN distribution
   - Code splitting
   - Lazy load routes

4. **Real-time**:
   - Socket.io horizontal scaling
   - Redis adapter for multi-instance

### Cost Optimization

- Vercel Free: ~$0-5/month (for small projects)
- Neon Free: ~$0-5/month
- Production: ~$50-200/month for scaling

---

## Support & Resources

- **Backend docs**: `./backend/README.md`
- **Admin docs**: `./admin/README.md`
- **API docs**: `./backend/API.md`
- **Docker**: `./docker-compose.yml`

---

## Deployment Checklist

- [ ] Backend deployed to Vercel/Railway
- [ ] All environment variables configured
- [ ] Database created and migrated
- [ ] Admin panel deployed (web/desktop)
- [ ] SSL/HTTPS enabled
- [ ] API endpoints verified
- [ ] Real-time Socket.io tested
- [ ] Authentication working
- [ ] Monitoring configured
- [ ] Backup strategy implemented
- [ ] Team access configured
- [ ] Domain DNS records updated

---

**Version**: 1.0  
**Last Updated**: 2024  
**Status**: Ready for Production Deployment

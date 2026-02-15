# Quick Deployment Start - TAKSI Platform

Get the TAKSI admin dashboard and backend live in minutes.

## Prerequisites

- GitHub repository connected
- Vercel account (https://vercel.com)
- PostgreSQL database (Neon recommended: https://neon.tech)

---

## Step 1: Deploy Backend (5 minutes)

### 1.1 Create Database

1. Go to https://neon.tech and create free account
2. Create new project → "PostgreSQL 15"
3. Copy connection string (looks like: `postgresql://user:pass@host/db`)
4. Save for next step

### 1.2 Deploy to Vercel

```bash
# Option A: Via UI
1. Go to https://vercel.com/new
2. Select GitHub repository
3. Root directory: "taksi_app/backend"
4. Click "Deploy"

# Option B: Via CLI
npm i -g vercel
cd taksi_app/backend
vercel --prod
```

### 1.3 Add Environment Variables

In Vercel project settings → Environment Variables:

```
DATABASE_URL=<from Neon step 1.1>
JWT_SECRET=taksi-super-secret-2024-min-32-chars
YANDEX_API_KEY=your-api-key
SMS_API_KEY=your-sms-key
CORS_ORIGIN=https://localhost:3000,https://youradmin.vercel.app
NODE_ENV=production
```

### 1.4 Test Backend

```bash
# Get your Vercel URL from deployment
curl https://your-backend-123.vercel.app/api/health
```

**Expected:** `{"status":"ok"}`

---

## Step 2: Deploy Admin Panel (5 minutes)

### 2.1 Update Configuration

Create `.env` in `admin/` folder:

```env
REACT_APP_API_BASE_URL=https://your-backend-123.vercel.app/api
REACT_APP_SOCKET_URL=https://your-backend-123.vercel.app
REACT_APP_ENV=production
```

### 2.2 Deploy Web Version

```bash
cd taksi_app/admin

# Option A: Vercel
vercel --prod

# Option B: Netlify
netlify deploy --prod --dir=build
```

### 2.3 Test Admin Panel

1. Go to your deployed URL
2. Login with:
   - Email: `admin@taksi.com`
   - Password: `admin123`
3. Check if dashboard metrics load

---

## Step 3: Build Desktop App (Optional)

```bash
cd taksi_app/admin

# Build Windows installer
npm run build-win

# Output: dist/Taksi Admin Setup.exe
```

Share installer with team!

---

## Verify Everything Works

### Dashboard Checklist

- [ ] Login page loads with dark theme
- [ ] Dashboard shows metrics (may be demo data)
- [ ] Sidebar navigation works
- [ ] Drivers page loads
- [ ] Rides page loads
- [ ] Earnings page loads
- [ ] Settings page loads
- [ ] Socket.io connected (green indicator)

### API Checklist

```bash
TOKEN="<from login response>"

# Test stats endpoint
curl https://your-backend/api/admin/stats \
  -H "Authorization: Bearer $TOKEN"

# Test drivers endpoint
curl https://your-backend/api/admin/drivers \
  -H "Authorization: Bearer $TOKEN"
```

---

## Troubleshooting

### Dashboard shows "No data" or 404 errors

**Solution:**
1. Check `REACT_APP_API_BASE_URL` is correct
2. Verify backend is deployed
3. Test API manually with curl
4. Check CORS settings

### Socket.io shows "Connecting..."

**Solution:**
1. Verify `REACT_APP_SOCKET_URL` matches backend
2. Check firewall allows WebSocket
3. Verify backend Socket.io is configured
4. Restart admin panel

### Backend 502 Bad Gateway

**Solution:**
1. Check `DATABASE_URL` is correct
2. Verify PostgreSQL is accessible
3. Check function logs: `vercel logs`
4. Review environment variables

---

## Production Checklist

Before going live:

- [ ] Backend deployed to Vercel
- [ ] Admin panel deployed to Vercel/Netlify
- [ ] Database created and migrated
- [ ] Environment variables set (all sensitive keys)
- [ ] CORS_ORIGIN updated with real domain
- [ ] SSL/HTTPS enabled
- [ ] Custom domain configured
- [ ] Backups configured
- [ ] Monitoring setup

---

## Costs

- **Vercel Backend:** $0-20/month (auto-scales)
- **Admin Panel:** $0-50/month (CDN + storage)
- **PostgreSQL:** $15-100/month (managed)
- **Total:** ~$15-170/month for production

---

## What's Next?

### Phase 2 (Optional)
- [ ] Set up analytics
- [ ] Add email notifications
- [ ] Configure payment processing
- [ ] Deploy mobile app
- [ ] Set up CI/CD pipeline
- [ ] Add monitoring/alerting

### Documentation
- Full deployment guide: `COMPLETE_DEPLOYMENT_GUIDE.md`
- Backend API docs: `backend/README.md`
- Admin panel guide: `admin/README.md`

---

## Support

- **Stuck?** Check detailed guides above
- **Errors?** Review logs in Vercel dashboard
- **Performance issues?** Enable monitoring in Vercel
- **Database problems?** Check Neon dashboard

---

## Summary

**You just deployed:**
✅ Professional Node.js backend API  
✅ Real-time admin dashboard  
✅ Production-grade PostgreSQL database  
✅ Responsive web interface  
✅ Desktop Electron app (optional)  

**Time to deployment:** ~15 minutes  
**Ready for:** 100+ concurrent users  
**All live on:** HTTPS with CDN  

🚀 **Your taxi aggregator is now live!**

---

Need more help? See `DEPLOYMENT_SUMMARY.md` for complete details.

# 🚕 TAKSI - Butun Deploy va Ishlatish Qo'llanmasi

## 📋 Loyihani Tushuntirish

TAKSI - to'liq taxminiy taxi agregator platformasi (Uber/Yandex.Taxi kabi):

### ✨ Asosiy Xususiyatlar:

#### Mijozlar uchun:
- 1 tugma bilan taksi chaqirish
- Real-time haydovchi kuzatish
- ETA (kelish vaqti) ko'rsatish
- Offline rejim (GPS SMS orqali)
- Buyurtma tarixi va reyting
- Dark/Light tema

#### Haydovchilar uchun:
- Online/Offline status
- Buyurtma qabul qilish
- Jonli tracking
- Kunlik daromad statistikasi
- Reyting va sharh
- Navigator integrasiyasi

#### Admin uchun:
- Real-time dashboard
- Haydovchi boshqaruvi
- Narx sozlamasi
- Daromad monitoring
- Excel/PDF hisobot

---

## 🛠️ Texnologiya Stack

| Komponent | Texnologiya | Versiya |
|-----------|-------------|---------|
| Mobile | Flutter | ^3.0 |
| Backend | Node.js + Express | ^18 |
| Database | PostgreSQL | ^13 |
| Admin | Electron + React | ^27, ^18 |
| Maps | Yandex Maps SDK | Latest |
| State | Riverpod/React hooks | ^2.4, ^18 |
| ORM | Prisma | ^5.0 |
| Real-time | Socket.io | ^4.7 |
| Auth | JWT | Standard |

---

## 📦 Proyektaning Ichki Tuzilishi

### Backend (Node.js + Express)

**Fayllar soni**: ~15 fayl

**Asosiy komponentlar**:
- REST API (15+ endpoint)
- Socket.io real-time
- Prisma ORM
- PostgreSQL database
- JWT authentication
- SMS integration (offline)

**Routes**:
```
/api/auth/          - 5 endpoint (ro'yxatdan o'tish, kirish)
/api/buyurtma/      - 5 endpoint (tarix, cancel, directions)
/api/haydovchi/     - 6 endpoint (online, location, earnings)
/api/admin/         - 7 endpoint (dashboard, drivers, settings)
/api/sms/           - 3 endpoint (offline mode)
```

### Mobile App (Flutter)

**Fayllar soni**: ~30 fayl

**Tuzilishi**:
```
lib/
  ├── core/        (API, Storage, Location services)
  ├── data/        (Models, Datasources, Repositories)
  ├── domain/      (Entities, Usecases)
  └── presentation/ (Pages, Widgets, Providers)
```

**Asosiy ekranlar**:
1. Login / Register
2. Home (taksi chaqirish)
3. Map (real-time tracking)
4. Order details
5. History
6. Profile
7. Driver dashboard (haydovchilar uchun)

### Admin Panel (Electron + React)

**Fayllar soni**: ~10 fayl

**Sahifalar**:
1. Dashboard (statistika)
2. Drivers (boshqaruv)
3. Rides (monitoring)
4. Earnings (daromad)
5. Statistics (analitika)
6. Settings (sozlamalar)

---

## 🚀 Deploy va Ishlatish

### 1️⃣ Lokal Development Muhiti

#### Talablar:
```bash
# Operatsion sistema
- Windows 10+ / macOS / Linux

# Asosiy toollar
- Node.js v18+
- Flutter v3.0+
- PostgreSQL v13+
- Docker (ixtiyoriy)

# IDEs
- VS Code (Backend + Admin)
- Android Studio / VS Code (Mobile)
```

#### O'rnatish:

```bash
# 1. Node.js
https://nodejs.org/

# 2. Flutter
https://flutter.dev/docs/get-started/install

# 3. PostgreSQL
https://www.postgresql.org/download/

# 4. Docker (ixtiyoriy)
https://www.docker.com/
```

---

### 2️⃣ Backend Setup va Deploy

#### Lokal Setup:

```bash
cd backend

# 1. Environment
cp .env.example .env

# 2. Edit .env
DATABASE_URL=postgresql://taksi_user:taksi_password@localhost:5432/taksi_db
JWT_SECRET=your_super_secret_key_here
YANDEX_API_KEY=your_yandex_key
SMS_API_KEY=your_sms_key

# 3. Dependencies
npm install

# 4. Database
npx prisma migrate dev --name init
npx prisma db seed

# 5. Run
npm run dev
# ✅ http://localhost:3000
```

#### Production Deploy (Docker):

```bash
# 1. Build image
docker build -t taksi-backend .

# 2. Run container
docker run -d \
  -p 3000:3000 \
  -e DATABASE_URL="postgresql://..." \
  -e JWT_SECRET="your_key" \
  --name taksi-backend \
  taksi-backend

# 3. Check logs
docker logs -f taksi-backend

# 4. Health check
curl http://localhost:3000/api/health
```

#### Docker Compose (Recommended):

```bash
# Root directoriyada
docker-compose up -d

# Database tayyorlash
docker-compose exec backend npx prisma migrate deploy

# Logs
docker-compose logs -f backend

# Stop
docker-compose down
```

---

### 3️⃣ Mobile App Setup va Deploy

#### Lokal Development:

```bash
cd mobile

# 1. Dependencies
flutter pub get

# 2. Android qurilmasini ulang (USB)
# yoki Android Emulator ochang

# 3. Run
flutter run

# 4. Hot reload (R)
# 5. Full restart (Shift+R)
```

#### Production Build (APK):

```bash
# Release build
flutter build apk --release

# Output
# build/app/outputs/flutter-app-release.apk

# Install qurilmada
flutter install

# Google Play uchun AAB
flutter build appbundle --release
```

#### Build Skripti Orqali:

```bash
./build_apk.sh
# ✅ APK: build/app/outputs/flutter-app-release.apk
```

---

### 4️⃣ Admin Panel Setup va Deploy

#### Lokal Development:

```bash
cd admin

# 1. Dependencies
npm install

# 2. Development
npm run dev
# ✅ http://localhost:3001 (browser)
# ✅ Electron window ochiladi

# 3. Hot reload (Ctrl+R)
```

#### Production Build (Windows EXE):

```bash
# Build
npm run build-exe

# Output
# dist/Taksi-Admin.exe

# Or use script
./build_exe.sh
```

#### Manual EXE Build:

```bash
npm run react-build
npm run build-exe

# dist/ folderdagi .exe faylni ozing
```

---

## 🌐 Deployment Checklist

### Backend (Production):

- [ ] `.env` file xavfsiz sozlandirildi
- [ ] JWT_SECRET kompleks parol
- [ ] Database backup sozlamasi
- [ ] CORS correctly configured
- [ ] SSL/HTTPS sozlamasi (nginx/Apache orqali)
- [ ] PM2 yoki supervisor sozlandirildi
- [ ] Monitoring va alerts
- [ ] Log rotation sozlandirildi

### Mobile (PlayStore):

- [ ] Versiya raqami yangilandi
- [ ] Keystore file xavfsiz saqlangan
- [ ] Play Console accounti yaratildi
- [ ] Privacy policy yozildi
- [ ] Screenshots va description
- [ ] Release notes
- [ ] Beta testing (internal)
- [ ] Production release

### Admin (Distribution):

- [ ] Code signed (ixtiyoriy)
- [ ] Installer created
- [ ] Portable version
- [ ] Version number
- [ ] Release notes
- [ ] Download link

---

## 📊 API Documentation

### Base URL
```
Development: http://localhost:3000/api
Production:  https://api.taksi.uz/api
```

### Authentication
```
Header: Authorization: Bearer <JWT_TOKEN>
Token validity: 7 days
Refresh: POST /api/auth/refresh
```

### Response Format
```json
{
  "success": true,
  "data": { ... },
  "xato": null,
  "timestamp": "2024-02-12T10:30:00Z"
}
```

### Error Handling
```json
{
  "success": false,
  "xato": "Tavsif",
  "status": 400,
  "timestamp": "2024-02-12T10:30:00Z"
}
```

---

## 🔐 Security Best Practices

### Backend
- ✅ JWT with expiration
- ✅ Password hashing (bcrypt)
- ✅ Rate limiting
- ✅ Input validation
- ✅ CORS whitelisting
- ✅ SQL injection protection (Prisma)
- ✅ HTTPS/SSL certificate

### Mobile
- ✅ Secure storage (Flutter Secure Storage)
- ✅ SSL pinning
- ✅ Obfuscation (Release builds)
- ✅ Permission management
- ✅ Data encryption

### Admin
- ✅ Session management
- ✅ Role-based access
- ✅ Audit logging
- ✅ Encrypted credentials

---

## 📱 Testing

### Backend
```bash
# Unit tests
npm test

# API testing
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"telefon":"+998901234567","password":"test"}'
```

### Mobile
```bash
# Unit/Widget tests
flutter test

# Integration tests
flutter drive
```

### Admin
```bash
# Component tests
npm test
```

---

## 🐛 Debugging Tips

### Backend
```bash
# Verbose logging
DEBUG=* npm run dev

# Database inspection
npx prisma studio

# Network inspection
curl -v http://localhost:3000/api/health
```

### Mobile
```bash
# Verbose logs
flutter run -v

# Dart DevTools
dart devtools

# Device logs
flutter logs
```

### Admin
```bash
# DevTools (F12)
# Network tab
# Console
```

---

## 🚨 Common Issues & Solutions

### Backend Errors

**Port 3000 already in use**
```bash
# Linux/Mac
lsof -i :3000
kill -9 <PID>

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Database connection failed**
```bash
# PostgreSQL running?
psql -U taksi_user -d taksi_db

# Check DATABASE_URL
echo $DATABASE_URL
```

**Prisma migration stuck**
```bash
npx prisma migrate resolve --rolled-back init
npx prisma migrate deploy
```

### Mobile Issues

**Flutter not found**
```bash
flutter clean
flutter pub get
flutter run
```

**Device not detected**
```bash
# USB Debug enabled?
adb devices
flutter run -v
```

### Admin Issues

**npm install fails**
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

---

## 📈 Performance Optimization

### Backend
- ✅ Database indexing
- ✅ Pagination (20 items default)
- ✅ Caching (Redis optional)
- ✅ Connection pooling

### Mobile
- ✅ Image optimization
- ✅ Lazy loading
- ✅ Code splitting
- ✅ Minimal dependencies

### Admin
- ✅ Code splitting
- ✅ Virtual scrolling
- ✅ Memoization (React.memo)
- ✅ Lazy loading routes

---

## 📞 Support & Maintenance

### Regular Tasks
- [ ] Database backups (daily)
- [ ] Security updates (weekly)
- [ ] Log rotation (daily)
- [ ] Performance monitoring
- [ ] User support

### Monitoring
```bash
# Backend uptime
curl -I http://localhost:3000/api/health

# Database size
SELECT pg_size_pretty(pg_database_size('taksi_db'));

# Active connections
SELECT datname, count(*) FROM pg_stat_activity GROUP BY datname;
```

---

## 📚 Additional Resources

### Documentation
- [Flutter docs](https://flutter.dev/docs)
- [Express.js guide](https://expressjs.com)
- [Prisma docs](https://www.prisma.io/docs/)
- [Socket.io guide](https://socket.io/docs/)
- [React documentation](https://react.dev)
- [Electron docs](https://www.electronjs.org/docs)

### Deployment Platforms
- **Backend**: Heroku, Railway, Render, Digital Ocean
- **Mobile**: Google Play, TestFlight, Firebase App Distribution
- **Admin**: GitHub Releases, Itch.io, Custom CDN

---

## 🎯 Success Criteria

✅ Barcha 55+ fayllar complete
✅ 3000+ qator kod
✅ 7 main tables + relations
✅ 15+ API endpoints
✅ Real-time Socket.io
✅ Offline mode (SMS)
✅ Admin panel
✅ Production ready
✅ Full Uzbek language
✅ Dark/Light themes

---

## 🚀 Next Steps

1. **Setup** - Shunaqa qo'llanmani follow qiling
2. **Test** - Backend, mobile, admin
3. **Deploy** - Production environment
4. **Monitor** - Logs va performance
5. **Maintain** - Updates va security

---

## 📞 Quick Commands

```bash
# Backend dev
cd backend && npm run dev

# Mobile dev
cd mobile && flutter run

# Admin dev
cd admin && npm run dev

# Docker (all)
docker-compose up -d

# Build all
./start_all.sh

# Clean all
rm -rf */node_modules */dist */build
```

---

**🎉 TAKSI platformasi ready for production!**

**Support: docs/README fayllarida**

**Version: 1.0.0**
**Last Updated: 2024-02-12**

---

*TAKSI - Shahar taksi xizmati oddiy, tez va ishonchli 🚕✨*

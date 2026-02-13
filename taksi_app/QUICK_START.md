# 🚀 TAKSI - Tez Boshlash Qo'llanmasi

## 📋 Asosiy talablar

- **Node.js**: v18 yoki undan yuqori
- **Flutter**: v3.0 yoki undan yuqori
- **PostgreSQL**: v13 yoki undan yuqori
- **Docker** (ixtiyoriy): Bazani konteynerizatsiya uchun
- **Electron**: Windows EXE uchun

---

## 🚀 1. Backend o'rnatish va ishga tushirish

```bash
# Backend directoriyasiga o'tish
cd backend

# Environment faylini yaratish
cp .env.example .env

# .env faylini to'ldiring:
# DATABASE_URL=postgresql://taksi_user:taksi_password@localhost:5432/taksi_db
# JWT_SECRET=your_secret_key
# YANDEX_API_KEY=your_key
# SMS_API_KEY=your_key

# Dependencies o'rnatish
npm install

# Database tayyorlash
npx prisma migrate dev --name init

# Server ishga tushirish
npm run dev

# ✅ Backend: http://localhost:3000 da ishlamoqda
# 📊 Socket.io: ws://localhost:3000
```

---

## 📱 2. Mobile App o'rnatish

```bash
# Mobile directoriyasiga o'tish
cd mobile

# Flutter dependencies
flutter pub get

# Android qurilmani yoki emulyatorni ulash
# (USB orqali qurilma yoki Android Emulator)

# App ishga tushirish
flutter run

# ✅ Mobile: Qurilmada ishlamoqda
```

### APK Build qilish:

```bash
# Release APK
./build_apk.sh

# ✅ APK: build/app/outputs/flutter-app-release.apk
```

---

## 💻 3. Admin Panel o'rnatish

```bash
# Admin directoriyasiga o'tish
cd admin

# Dependencies
npm install

# Development rejimida
npm run dev

# ✅ Admin: http://localhost:3000 da ishlamoqda

# Windows EXE build
./build_exe.sh

# ✅ EXE: dist/ directoriyasida
```

---

## 🐳 4. Docker orqali (Tavsiya etiladi)

```bash
# Loyihaning asosiy directoriyasida

# Barcha xizmatlarni ishga tushirish
docker-compose up -d

# Logs ko'rish
docker-compose logs -f backend

# Durdush
docker-compose down
```

---

## 🔧 5. Konfiguratsiya

### Backend `.env` fayli

```env
# Database
DATABASE_URL="postgresql://taksi_user:taksi_password@localhost:5432/taksi_db"

# JWT
JWT_SECRET="your_super_secret_key_change_this"
JWT_EXPIRE="7d"

# Server
PORT=3000
NODE_ENV=development

# Yandex Maps
YANDEX_API_KEY="your_yandex_maps_key"

# SMS Provider
SMS_API_KEY="your_sms_provider_key"
SMS_API_URL="https://api.eskiz.uz/api"

# CORS
CORS_ORIGIN="http://localhost:3001,http://192.168.1.100:3000"
```

### Mobile `lib/core/constants/api_constants.dart`

```dart
const String API_BASE_URL = 'http://192.168.1.100:3000/api';
const String YANDEX_API_KEY = 'your_yandex_key';
```

---

## 📊 API Endpoints

### Auth
```
POST   /api/auth/register              # Ro'yxatdan o'tish
POST   /api/auth/login                 # Kirish
POST   /api/auth/register-driver       # Haydovchi ro'yxatdan o'tish
GET    /api/auth/me                    # Hozirgi user
```

### Buyurtmalar
```
POST   /api/buyurtma                   # Yangi buyurtma
GET    /api/buyurtma                   # Tarix
GET    /api/buyurtma/:id               # Tafsilotlar
POST   /api/buyurtma/:id/cancel        # Bekor qilish
```

### Haydovchilar
```
POST   /api/haydovchi/online           # Online bo'lish
POST   /api/haydovchi/offline          # Offline bo'lish
POST   /api/haydovchi/location         # Joylashuvni yangilash
GET    /api/haydovchi/profile          # Profil
GET    /api/haydovchi/earnings         # Kunlik daromad
```

### Admin
```
GET    /api/admin/dashboard            # Bosh sahifa
GET    /api/admin/drivers              # Haydovchilar ro'yxati
GET    /api/admin/stats                # Statistika
PUT    /api/admin/settings             # Sozlamalarni o'zgartirish
```

---

## 🧪 Test qilish

### Demo Login (Admin)
- Email: `admin@taksi.com`
- Parol: `admin123`

### Test Telefon (Mobile)
- `+998 90 123 45 67`
- Parol: `password123`

---

## 📱 Socket.io Events

### Haydovchidan
```javascript
'haydovchi_online'           // Online
'haydovchi_offline'          // Offline
'joylashuv_yangilandi'       // GPS
'buyurtma_qabul_qilindi'     // Qabul qilish
```

### Serverdan Mijozga
```javascript
'yangi_buyurtma'             // Haydovchi topildi
'buyurtma_jamlandi'          // Buyurtma yaratildi
'haydovchi_joylashuvi'       // Live tracking
```

---

## 🐛 Debugging

### Backend Logs
```bash
cd backend
npm run dev  # Nodemon bilan real-time logs
tail -f logs/combined.log
```

### Mobile
```bash
flutter logs
flutter run -v  # Verbose mode
```

### Admin
```bash
npm run dev
# DevTools: F12
```

---

## 📦 Production Deploy

### Backend (Dockerfile)
```bash
docker build -t taksi-backend .
docker run -d -p 3000:3000 \
  -e DATABASE_URL="..." \
  -e JWT_SECRET="..." \
  taksi-backend
```

### Mobile (PlayStore)
```bash
flutter build appbundle
# Google Play Console ga yuklash
```

### Admin (Distributiv)
```bash
npm run build-exe
# dist/ folderdagi EXE fayli
```

---

## ⚠️ Muhim

1. **.env** faylida `JWT_SECRET` va `DATABASE_URL` ni o'zgartiring
2. **YANDEX_API_KEY** ni haqiqiy key ga almashtiring
3. **SMS_API_KEY** ni SMS provayderingiz key ga almashtiring
4. Production-da **HTTPS** ishlatish majburiy

---

## 📞 Qo'llab-quvvatlash

### Common Issues

**Port 3000 allaqachon ishlatilmoqda?**
```bash
# Boshqa portda ishga tushirish
PORT=3001 npm run dev
```

**Database ulanmadi?**
```bash
# PostgreSQL tekshirish
psql -U taksi_user -d taksi_db -h localhost
```

**Flutter qurilmada ishlamaydi?**
```bash
flutter clean
flutter pub get
flutter run -v
```

---

## 📝 Loyihani qayta ishlash

1. **Branch yaratish**: `git checkout -b feature/new-feature`
2. **O'zgarishlari commit**: `git commit -m "Tavsif"`
3. **Push**: `git push origin feature/new-feature`
4. **Pull Request**: GitHub orqali

---

## 📈 Versiya tarix

- **v1.0.0** - Asosiy xususiyatlar
  - ✅ Taksi chaqirish
  - ✅ Real-time tracking
  - ✅ Offline rejim
  - ✅ Admin paneli
  - ✅ Reyting tizimi

---

**🎉 Tayyorsizmi? Ishga tushiramiz!**

```bash
# Barcha xizmatlarni bir buyruq bilan ishga tushirish
./start_all.sh
```

---

**TAKSI - Shahar taksi xizmati oddiy, tez va ishonchli** 🚕✨

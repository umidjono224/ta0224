# 🚕 TAKSI - Shahar Taksi Agregator Platformasi

Kichik shaharlar va rayonlar uchun to'liq taksi agregator platformasi.

## 📱 Xususiyatlar

### Mijozlar uchun:
- ✅ 1 bosish bilan taksi chaqirish
- ✅ Jonli haydovchi kuzatish
- ✅ ETA (kelish vaqti) ko'rsatish
- ✅ Masofa va narx kalkulyatori
- ✅ Buyurtma tarixi
- ✅ Reyting va sharh
- ✅ Offline rejim (SMS orqali)

### Haydovchilar uchun:
- ✅ Ro'yxatdan o'tish va tasdiq
- ✅ Online/Offline holati
- ✅ Jonli buyurtma shartnomasi
- ✅ Navigator integratsiyasi
- ✅ Kunlik daromad statistikasi
- ✅ Buyurtma tarixi

### Admin Paneli:
- ✅ Real-time dashboard
- ✅ Haydovchi management
- ✅ Narx sozlamasi
- ✅ Kuchli hisobotlar
- ✅ Excel/PDF eksport

## 🛠️ Texnologiya Stack

```
📱 Mobile: Flutter (Android-first, Clean Architecture)
🔌 Backend: Node.js + Express + PostgreSQL + Socket.io
💻 Desktop: Electron + React + Tailwind
🗺️ Maps: Yandex Maps SDK
🔐 Auth: JWT
```

## 📦 Loyiha Struktura

```
taksi-app/
├── mobile/                    # Flutter loyihasi
│   ├── lib/
│   │   ├── core/
│   │   ├── data/
│   │   ├── domain/
│   │   ├── presentation/
│   │   └── main.dart
│   ├── pubspec.yaml
│   └── build_apk.sh
│
├── backend/                   # Node.js + Express
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── models/
│   │   ├── middleware/
│   │   └── socket/
│   ├── prisma/schema.prisma
│   ├── .env.example
│   ├── package.json
│   └── Dockerfile
│
├── admin/                     # Electron + React
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   ├── electron/main.js
│   ├── package.json
│   └── build_exe.sh
│
└── docker-compose.yml        # Barcha xizmatlar

```

## 🚀 Tez Boshlash

### 1️⃣ Zarurliklari o'rnatish

```bash
# Backend
cd backend
npm install
npm run setup

# Mobile
cd ../mobile
flutter pub get

# Admin
cd ../admin
npm install
```

### 2️⃣ Atrof-muhit sozlamasi

```bash
# Backend
cp backend/.env.example backend/.env
# .env faylni to'ldiring
```

### 3️⃣ Bazani tayyorlash

```bash
cd backend
npx prisma migrate dev --name init
npx prisma db seed
```

### 4️⃣ Ishga tushirish

```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Mobile (USB orqali qurilma)
cd mobile
flutter run

# Terminal 3: Admin
cd admin
npm run dev

# Barcha xizmatlarni Docker orqali
docker-compose up
```

## 🔧 Konfiguratsiya

### Backend `.env`

```
DATABASE_URL=postgresql://user:password@localhost:5432/taksi_db
JWT_SECRET=your_super_secret_key_change_this
YANDEX_API_KEY=your_yandex_maps_key
SMS_API_KEY=your_sms_provider_key
NODE_ENV=development
PORT=3000
```

### Mobile `lib/core/constants/api_constants.dart`

```dart
const String API_BASE_URL = 'http://192.168.1.100:3000/api';
const String YANDEX_API_KEY = 'your_key';
```

## 📱 Mobile Tuzilish

```
lib/
├── core/
│   ├── constants/          # API, regionlar
│   ├── services/           # Network, Storage, Localization
│   └── utils/              # Helpers
├── data/
│   ├── datasources/        # Remote/Local
│   ├── models/             # JSON models
│   └── repositories/       # Implementation
├── domain/
│   ├── entities/           # Business entities
│   ├── repositories/       # Abstract
│   └── usecases/           # Business logic
└── presentation/
    ├── pages/              # Ekranlar
    ├── widgets/            # UI komponentlari
    ├── providers/          # State management (Riverpod)
    └── theme/              # Ranglar, shriftlar
```

## 🗄️ Database Schema

### Asosiy Jadvallar:
- `users` - Foydalanuvchilar
- `drivers` - Haydovchilar
- `cars` - Avtomobillar
- `rides` - Buyurtmalar
- `payments` - To'lovlar
- `ratings` - Reyting/Sharh

## 🔌 Socket.io Event lari

```javascript
// Haydovchidan Serverga
'driver:online'              // Online bo'ldi
'driver:offline'             // Offline bo'ldi
'driver:location_update'     // Joylashuv yangilandi
'ride:accepted'              // Buyurtmani qabul qildi
'ride:started'               // Safar boshlandi
'ride:completed'             // Safar tugadi

// Serverdan Mijozga
'ride:driver_found'          // Haydovchi topildi
'ride:driver_arriving'       // Haydovchi yo'lda
'ride:driver_location'       // Live joylashuv
'ride:status_changed'        // Holati o'zgardi
```

## 📊 API Endpoints

### Auth
```
POST   /api/auth/register        # Ro'yxatdan o'tish
POST   /api/auth/login           # Kirish
POST   /api/auth/refresh         # Token yangilash
POST   /api/auth/logout          # Chiqish
```

### Rides (Buyurtmalar)
```
POST   /api/rides                # Yangi buyurtma
GET    /api/rides/:id            # Buyurtma tafsilot
GET    /api/rides/history        # Tarix
POST   /api/rides/:id/cancel     # Bekor qilish
```

### Drivers
```
GET    /api/drivers/available    # Mavjud haydovchilar
POST   /api/drivers/:id/accept   # Qabul qilish
POST   /api/drivers/location     # Joylashuvni yuborish
```

### Admin
```
GET    /api/admin/stats          # Statistika
GET    /api/admin/drivers        # Barcha haydovchilar
POST   /api/admin/drivers/:id/block
GET    /api/admin/earnings       # Daromadlar
```

## 🔐 Xavfsizlik

- ✅ JWT tokenlar
- ✅ Password hashing (bcrypt)
- ✅ Rate limiting
- ✅ Input validation
- ✅ CORS sozlamasi
- ✅ SQL injection himoyasi (Prisma ORM)

## 📈 O'lchamlar

```
Backend:  ~500 satr kod (barcha routes)
Mobile:   ~2000 satr kod
Admin:    ~1500 satr kod
Database: 7 asosiy jadval
```

## 🐛 Debugging

### Mobile
```bash
flutter logs
flutter run -v
```

### Backend
```bash
npm run dev  # Nodemon bilan
```

### Admin
```bash
npm start
```

## 📦 Build va Deploy

### Mobile (APK)
```bash
cd mobile
./build_apk.sh
# build/app/outputs/flutter-app-release.apk
```

### Backend (Docker)
```bash
docker build -t taksi-backend .
docker run -d -p 3000:3000 taksi-backend
```

### Admin (EXE)
```bash
cd admin
./build_exe.sh
# dist/Taksi-Admin.exe
```

## 🌐 Til

Butun platforma **Uzbek (Latin)** tilida:
- ✅ UI text
- ✅ Xatolar/alerts
- ✅ Dokumentasiya
- ✅ Code comments
- ✅ Database labellar

## 📞 Qo'llab-quvvatlash

Har bir fayl to'liq comments bilan:
```dart
/// Haydovchining eng yaqin orderlarini topadi
Future<List<Ride>> findNearestRides() async { ... }
```

## 📝 Litsenziya

MIT License

## 👨‍💻 Ishlab Chiqarish Jarayoni

1. Git checkout: `git checkout -b feature/new-feature`
2. O'zgarishlari commit: `git commit -m "Tavsif"`
3. Push: `git push origin feature/new-feature`
4. Pull Request

## 🎯 Hozirgi Versiya

- v1.0.0 - Asosiy funksiyalar
- Real-time taksi chaqirish
- Full offline rejim
- Admin paneli
- Reyting tizimi

---

**TAKSI - Shahar taksi xizmati oddiy, tez va ishonchli** 🚕✨

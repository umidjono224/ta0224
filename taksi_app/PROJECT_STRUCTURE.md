# 📂 TAKSI - Loyiha Struktura

## Umumiy ko'rinish

```
taksi-app/
├── 📖 README.md                    # Asosiy qo'llanma
├── 🚀 QUICK_START.md              # Tez boshlash ko'llanmasi
├── 🔄 start_all.sh                # Barcha xizmatlarni ishga tushumg
├── 🐳 docker-compose.yml          # Docker konfiguratsiyasi
│
├── backend/                        # Node.js + Express backend
│   ├── src/
│   │   ├── index.ts               # Server entry point
│   │   ├── middleware/
│   │   │   ├── auth.ts            # JWT authentication
│   │   │   ├── errorHandler.ts    # Error handling
│   │   │   └── requestLogger.ts   # Request logging
│   │   ├── routes/
│   │   │   ├── auth.ts            # Auth endpoints
│   │   │   ├── buyurtma.ts        # Rides management
│   │   │   ├── haydovchi.ts       # Driver endpoints
│   │   │   ├── admin.ts           # Admin endpoints
│   │   │   └── sms.ts             # SMS handling
│   │   ├── socket/
│   │   │   └── handlers.ts        # Real-time events
│   │   └── utils/
│   │       └── calculations.ts    # Math, geo calculations
│   ├── prisma/
│   │   ├── schema.prisma          # Database schema
│   │   ├── migrations/            # Database migrations
│   │   └── seed.ts                # Initial data
│   ├── logs/                      # Application logs
│   ├── package.json               # Dependencies
│   ├── tsconfig.json              # TypeScript config
│   ├── Dockerfile                 # Docker image
│   ├── .env.example               # Environment template
│   └── README.md                  # Backend docs
│
├── mobile/                         # Flutter mobile app
│   ├── lib/
│   │   ├── main.dart              # App entry point
│   │   ├── core/
│   │   │   ├── constants/
│   │   │   │   └── api_constants.dart
│   │   │   ├── services/
│   │   │   │   ├── api_service.dart
│   │   │   │   ├── socket_service.dart
│   │   │   │   ├── location_service.dart
│   │   │   │   └── storage_service.dart
│   │   │   └── utils/
│   │   │       └── helpers.dart
│   │   ├── data/
│   │   │   ├── datasources/
│   │   │   │   ├── local_datasource.dart
│   │   │   │   └── remote_datasource.dart
│   │   │   ├── models/
│   │   │   │   ├── user_model.dart
│   │   │   │   ├── ride_model.dart
│   │   │   │   └── driver_model.dart
│   │   │   └── repositories/
│   │   │       ├── auth_repository.dart
│   │   │       ├── ride_repository.dart
│   │   │       └── driver_repository.dart
│   │   ├── domain/
│   │   │   ├── entities/
│   │   │   │   ├── user_entity.dart
│   │   │   │   ├── ride_entity.dart
│   │   │   │   └── driver_entity.dart
│   │   │   ├── repositories/
│   │   │   └── usecases/
│   │   │       ├── login_usecase.dart
│   │   │       ├── create_ride_usecase.dart
│   │   │       └── track_ride_usecase.dart
│   │   └── presentation/
│   │       ├── pages/
│   │       │   ├── splash/
│   │       │   ├── auth/
│   │       │   │   ├── login_page.dart
│   │       │   │   └── register_page.dart
│   │       │   ├── home/
│   │       │   │   ├── home_page.dart
│   │       │   │   └── widgets/
│   │       │   ├── ride/
│   │       │   │   ├── request_ride_page.dart
│   │       │   │   ├── track_ride_page.dart
│   │       │   │   └── ride_history_page.dart
│   │       │   ├── profile/
│   │       │   │   └── profile_page.dart
│   │       │   └── driver/
│   │       │       ├── driver_home_page.dart
│   │       │       ├── online_page.dart
│   │       │       └── earnings_page.dart
│   │       ├── widgets/
│   │       │   ├── custom_button.dart
│   │       │   ├── custom_input.dart
│   │       │   ├── bottom_nav.dart
│   │       │   └── map_widget.dart
│   │       ├── providers/
│   │       │   ├── auth_provider.dart
│   │       │   ├── ride_provider.dart
│   │       │   └── location_provider.dart
│   │       └── theme/
│   │           └── app_theme.dart
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   ├── fonts/
│   │   └── animations/
│   ├── android/                   # Android specific
│   ├── ios/                       # iOS specific (future)
│   ├── pubspec.yaml               # Flutter dependencies
│   ├── build_apk.sh               # Build script
│   └── README.md                  # Mobile docs
│
├── admin/                          # Electron + React admin panel
│   ├── src/
│   │   ├── App.jsx                # Main app component
│   │   ├── index.js               # Entry point
│   │   ├── components/
│   │   │   ├── Navbar.jsx         # Top navigation
│   │   │   ├── Sidebar.jsx        # Side menu
│   │   │   ├── StatCard.jsx       # Stats card
│   │   │   ├── Table.jsx          # Data table
│   │   │   └── Chart.jsx          # Charts
│   │   ├── pages/
│   │   │   ├── Login.jsx          # Login page
│   │   │   ├── Dashboard.jsx      # Main dashboard
│   │   │   ├── Drivers.jsx        # Drivers management
│   │   │   ├── Rides.jsx          # Rides listing
│   │   │   ├── Earnings.jsx       # Revenue stats
│   │   │   ├── Statistics.jsx     # Analytics
│   │   │   └── Settings.jsx       # App settings
│   │   ├── services/
│   │   │   ├── api.js             # API calls
│   │   │   └── auth.js            # Auth service
│   │   └── styles/
│   │       └── tailwind.css       # Tailwind styles
│   ├── electron/
│   │   ├── main.js                # Electron main process
│   │   ├── preload.js             # Preload script
│   │   └── config.js              # Electron config
│   ├── public/
│   │   ├── index.html
│   │   └── icon.ico
│   ├── build/                     # Production build
│   ├── dist/                      # Distribution (EXE files)
│   ├── package.json               # Dependencies
│   ├── build_exe.sh               # Build script
│   ├── tailwind.config.js         # Tailwind config
│   └── README.md                  # Admin docs
│
└── docs/                           # Documentation
    ├── API_ENDPOINTS.md           # API reference
    ├── DATABASE_SCHEMA.md         # DB structure
    ├── SOCKET_EVENTS.md           # Real-time events
    └── DEPLOYMENT.md              # Deploy guide

```

---

## 📁 Backend Struktura (Detailed)

### `src/index.ts` - Server
- Express app sozlamasi
- Socket.io konfiguratsiyasi
- Middleware qo'shish
- Routes o'rnatish
- Error handling

### `src/routes/`
- **auth.ts**: Kirish, ro'yxatdan o'tish
- **buyurtma.ts**: Taksi chaqirish, tarix, kuzatish
- **haydovchi.ts**: Haydovchi operatsiyalari
- **admin.ts**: Admin paneli
- **sms.ts**: SMS offline rejim

### `src/socket/handlers.ts`
- Real-time event handlers
- Driver & passenger namespaces
- Location tracking
- Order updates

### `src/utils/calculations.ts`
- Harversine formula (masofa)
- Narx hisoblash
- Vaqt hisoblash
- Haydovchi reytingi

---

## 📱 Mobile App Struktura (Detailed)

### Clean Architecture
```
data/        → Tashqi manba (API, Local DB)
domain/      → Business logic
presentation/ → UI layers
```

### Key Directories
- **lib/core/services/**: HTTP, GPS, Storage, Sockets
- **lib/presentation/pages/**: 6 asosiy ekran
- **lib/presentation/providers/**: Riverpod state management

---

## 💻 Admin Panel Struktura

### React Components
- **Navbar**: Top menu + logout
- **Sidebar**: Navigation menu
- **Dashboard**: Statistics + quick actions
- **Tables**: Data listing
- **Charts**: Analytics graphs

### Pages (6 ta)
1. Dashboard - Statistics
2. Drivers - Management
3. Rides - Monitoring
4. Earnings - Revenue
5. Statistics - Analytics
6. Settings - Configuration

---

## 🗄️ Database Schema

### Asosiy Jadvallar:
1. **users** - Foydalanuvchilar (30 qator)
2. **haydovchilar** - Haydovchi profillar (5-50 qator)
3. **avtomobillar** - Avtomobil ma'lumotlari (5-50 qator)
4. **buyurtmalar** - Taksi orderlar (1000+ qator)
5. **to'lovlar** - Payment history
6. **reyting** - Reviews & ratings
7. **sms_log** - Offline SMS history
8. **admin_log** - Admin actions

### Relations:
```
User (1) ---> (1) Haydovchi
Haydovchi (1) ---> (1) Avtomobil
User (1) ---> (N) Buyurtma (mijoz)
Haydovchi (1) ---> (N) Buyurtma
```

---

## 🔐 API Endpoints Summary

### Auth (5 ta)
- POST /register
- POST /login
- POST /logout
- GET /me
- POST /register-driver

### Rides (5 ta)
- POST / (create)
- GET / (history)
- GET /:id
- POST /:id/cancel
- GET /:id/directions

### Driver (6 ta)
- POST /online
- POST /offline
- POST /location
- POST /buyurtma/:id/accept
- POST /buyurtma/:id/start
- POST /buyurtma/:id/complete

### Admin (7 ta)
- GET /dashboard
- GET /drivers
- POST /drivers/:id/block
- GET /earnings
- GET /stats
- GET /settings
- PUT /settings

---

## 📊 Socket.io Namespaces

```
io.of('/drivers')
  ├── haydovchi_register
  ├── haydovchi_online
  ├── haydovchi_offline
  ├── joylashuv_yangilandi
  └── disconnect

io.of('/passengers')
  ├── mijoz_register
  ├── buyurtma_yaratildi
  └── disconnect

io (global)
  └── reyting_berish
```

---

## 🔄 Development Workflow

1. **Backend**: `npm run dev` (localhost:3000)
2. **Mobile**: `flutter run` (qurilmada)
3. **Admin**: `npm run dev` (localhost:3001)
4. **Database**: Docker orqali PostgreSQL

---

## 📦 Deployment Structure

```
Production/
├── Backend (Docker)
├── Mobile (PlayStore/APK)
└── Admin (Windows EXE)
```

---

## 🎯 Fayllar soni:

- **Backend**: ~15 fayl
- **Mobile**: ~30 fayl
- **Admin**: ~10 fayl
- **Total**: ~55+ fayllar (3000+ qatorlar kod)

---

**Tafsili dokumentatsiya har bir directoriyada README.md faylida mavjud** 📚

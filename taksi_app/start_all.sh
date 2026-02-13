#!/bin/bash

# TAKSI - Barcha xizmatlarni ishga tushirish skripti
# Ushbu skript backend, mobile, va admin ni bir bujaruq bilan ishga tushiradi

set -e

echo "🚕 TAKSI - Barcha xizmatlarni ishga tushirish"
echo "=============================================="
echo ""

# Ranglar
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Loyiha root direktoriyasi
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo -e "${BLUE}📁 Loyiha direktoriyasi: ${PROJECT_ROOT}${NC}"
echo ""

# 1. Backend tekshirish
echo -e "${YELLOW}1️⃣  Backend tekshirilmoqda...${NC}"
if [ ! -d "$PROJECT_ROOT/backend" ]; then
    echo -e "${RED}❌ Backend direktoriyasi topilmadi${NC}"
    exit 1
fi

if [ ! -f "$PROJECT_ROOT/backend/.env" ]; then
    echo -e "${YELLOW}⚠️  Backend .env fayli yo'q. .env.example dan nusxa olilinmoqda...${NC}"
    cp "$PROJECT_ROOT/backend/.env.example" "$PROJECT_ROOT/backend/.env"
fi

# 2. Database tekshirish
echo -e "${YELLOW}2️⃣  Database tayyorlanmoqda...${NC}"
echo "📌 Docker orqali PostgreSQL ishga tushurilmoqda..."
docker-compose -f "$PROJECT_ROOT/docker-compose.yml" up -d postgres redis

# 3. Backend ishga tushirish
echo -e "${YELLOW}3️⃣  Backend ishga tushirilmoqda...${NC}"
cd "$PROJECT_ROOT/backend"

if [ ! -d "node_modules" ]; then
    echo "   📦 Dependencies o'rnatilmoqda..."
    npm install > /dev/null 2>&1
fi

echo "   🔨 Database migratsiyasi..."
npx prisma migrate deploy > /dev/null 2>&1

# Backend background'da ishga tushumg
nohup npm run dev > ../../logs/backend.log 2>&1 &
BACKEND_PID=$!
echo -e "${GREEN}   ✅ Backend ishga tushdi (PID: $BACKEND_PID)${NC}"

# Kutish (backend ishga tushishi uchun)
sleep 3

# 4. Admin Panel ishga tushirish (ixtiyoriy)
echo -e "${YELLOW}4️⃣  Admin Panel tayyorlanmoqda (ixtiyoriy)...${NC}"
if command -v npm &> /dev/null; then
    cd "$PROJECT_ROOT/admin"
    
    if [ ! -d "node_modules" ]; then
        echo "   📦 Dependencies o'rnatilmoqda..."
        npm install > /dev/null 2>&1
    fi
    
    echo "   🏗️  React build..."
    npm run react-build > /dev/null 2>&1
    
    # Admin background'da
    nohup npm start > ../../logs/admin.log 2>&1 &
    ADMIN_PID=$!
    echo -e "${GREEN}   ✅ Admin Panel ishga tushdi (PID: $ADMIN_PID)${NC}"
fi

# 5. Flutter Mobile (faqat tayyorlik)
echo -e "${YELLOW}5️⃣  Mobile App tayyorlanmoqda...${NC}"
if command -v flutter &> /dev/null; then
    cd "$PROJECT_ROOT/mobile"
    
    echo "   📦 Flutter dependencies..."
    flutter pub get > /dev/null 2>&1
    
    echo -e "${BLUE}   📱 Mobile app qurilmaga ulaning va quyidagi buyruqni bajaring:${NC}"
    echo -e "${BLUE}      cd mobile && flutter run${NC}"
else
    echo -e "${YELLOW}   ⚠️  Flutter o'rnatilmagan${NC}"
fi

# 6. Xulosa
echo ""
echo -e "${GREEN}=============================================="
echo "✅ TAKSI xizmatlar ishga tushurildi!"
echo "=============================================="
echo ""

echo -e "${BLUE}📍 Xizmatlar joylashuvi:${NC}"
echo "   Backend API:   ${BLUE}http://localhost:3000${NC}"
echo "   Socket.io:     ${BLUE}ws://localhost:3000${NC}"
echo "   Admin Panel:   ${BLUE}http://localhost:3001${NC} (agar o'rnatilgan bo'lsa)"
echo "   Database:      ${BLUE}PostgreSQL @ localhost:5432${NC}"
echo ""

echo -e "${BLUE}📝 Log fayllar:${NC}"
echo "   Backend:   ${PROJECT_ROOT}/logs/backend.log"
echo "   Admin:     ${PROJECT_ROOT}/logs/admin.log"
echo ""

echo -e "${BLUE}🛑 Xizmatlarni to'xtatish:${NC}"
echo "   Backend:   kill $BACKEND_PID"
if [ -n "$ADMIN_PID" ]; then
    echo "   Admin:     kill $ADMIN_PID"
fi
echo "   Database:  docker-compose down"
echo ""

echo -e "${BLUE}📱 Mobile app:${NC}"
echo "   cd mobile && flutter run"
echo ""

echo -e "${YELLOW}💡 Tip: Localhost o'rniga 192.168.x.x IP-dan foydalaning${NC}"
echo "         agar mobil qurilma boshqa ma'shina'da bo'lsa"
echo ""

echo -e "${GREEN}🎉 Tayyorsizmi? Boshlang!${NC}"
echo ""

# Quit qilmay, processlarni kuzatishni davom ettirish
wait

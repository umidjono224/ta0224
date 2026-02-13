#!/bin/bash

# TAKSI Mobile App - APK Build Script
# Bu script Flutter loyihasini Android APK ga kompilyatsiya qiladi

set -e

echo "🚕 TAKSI Mobile Build Script"
echo "================================"

cd "$(dirname "$0")"

# Tayyorlik
echo "📦 Dependencies o'rnatilmoqda..."
flutter pub get

# Version
echo "🏗️ APK build qilinmoqda (Release)..."
flutter build apk --release

# Output
if [ -f "build/app/outputs/flutter-app-release.apk" ]; then
    echo ""
    echo "✅ APK muvaffaqiyatli yaratildi!"
    echo "📁 Fayl joylashuvi: build/app/outputs/flutter-app-release.apk"
    echo ""
    echo "📲 Qurilmaga o'rnatish:"
    echo "   flutter install -d <device_id>"
    echo ""
else
    echo "❌ APK yaratishda xato yuz berdi"
    exit 1
fi

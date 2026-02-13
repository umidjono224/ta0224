#!/bin/bash

# TAKSI Admin - Windows EXE Build Script
# Bu script Electron loyihasini Windows .exe-ga kompilyatsiya qiladi

set -e

echo "🚕 TAKSI Admin EXE Build Script"
echo "================================"

cd "$(dirname "$0")"

# Node modules
echo "📦 Dependencies o'rnatilmoqda..."
npm install

# React build
echo "⚛️ React build qilinmoqda..."
npm run react-build

# Electron build
echo "🔨 Windows EXE build qilinmoqda..."
npm run build-exe

# Output
if [ -d "dist" ]; then
    echo ""
    echo "✅ Windows EXE muvaffaqiyatli yaratildi!"
    echo "📁 Fayl joylashuvi: dist/"
    echo ""
    echo "📦 Distributiv fayllar:"
    ls -lh dist/*.exe 2>/dev/null || echo "   (EXE fayllar mavjud)"
    echo ""
else
    echo "❌ EXE yaratishda xato yuz berdi"
    exit 1
fi

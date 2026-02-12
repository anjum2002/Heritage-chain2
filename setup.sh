#!/bin/bash

# Heritage Chain - Quick Setup Script
# This script sets up the entire project for development

echo "🚀 Heritage Chain - Setup Script"
echo "=================================="
echo ""

# Check prerequisites
echo "📋 Checking prerequisites..."

if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js 16+"
    exit 1
fi

if ! command -v psql &> /dev/null; then
    echo "⚠️ PostgreSQL not found. Please install PostgreSQL"
    exit 1
fi

if ! command -v solana &> /dev/null; then
    echo "⚠️ Solana CLI not found. Please install Solana CLI"
fi

echo "✅ Prerequisites found"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

echo "📦 Installing frontend dependencies..."
cd frontend && npm install && cd ..

echo "📦 Installing backend dependencies..."
cd backend && npm install && cd ..

echo "✅ Dependencies installed"
echo ""

# Create databases
echo "🗄️ Setting up PostgreSQL..."
# Note: User may need to enter password
psql -U postgres -tc "SELECT 1 FROM pg_database WHERE datname = 'heritage_chain'" | grep -q 1 || \
    psql -U postgres -c "CREATE DATABASE heritage_chain;"

echo "✅ Database created"
echo ""

# Initialize schema
echo "🔧 Initializing database schema..."
psql -U postgres -d heritage_chain -f database/schema.sql

echo "✅ Schema initialized"
echo ""

# Create environment files
echo "📝 Creating .env files..."

if [ ! -f backend/.env ]; then
    cp backend/.env.example backend/.env
    echo "✅ Created backend/.env (edit with your values)"
fi

if [ ! -f frontend/.env ]; then
    cp frontend/.env.example frontend/.env
    echo "✅ Created frontend/.env (edit with your values)"
fi

echo ""
echo "=================================="
echo "✅ Setup Complete!"
echo ""
echo "Next steps:"
echo ""
echo "1. Edit backend/.env with your configuration:"
echo "   - DATABASE_URL"
echo "   - NFT_STORAGE_API_KEY"
echo "   - SOLANA_RPC_URL"
echo ""
echo "2. Edit frontend/.env with your configuration:"
echo "   - VITE_API_BASE_URL"
echo "   - VITE_NFT_STORAGE_API_KEY"
echo ""
echo "3. Start development servers:"
echo "   # Terminal 1 - Backend"
echo "   cd backend && npm run dev"
echo ""
echo "   # Terminal 2 - Frontend"
echo "   cd frontend && npm run dev"
echo ""
echo "4. Open http://localhost:3000 in your browser"
echo ""
echo "📚 For detailed setup instructions, see docs/SETUP.md"
echo ""

@echo off
REM Heritage Chain - Quick Setup Script (Windows)
REM This script sets up the entire project for development

echo.
echo 🚀 Heritage Chain - Setup Script for Windows
echo ============================================
echo.

REM Check Node.js
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js not found. Please install Node.js 16+
    pause
    exit /b 1
)

echo ✅ Node.js found
echo.

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

echo 📦 Installing frontend dependencies...
cd frontend
call npm install
cd ..

echo 📦 Installing backend dependencies...
cd backend
call npm install
cd ..

echo ✅ Dependencies installed
echo.

REM Create environment files
echo 📝 Creating .env files...

if not exist backend\.env (
    copy backend\.env.example backend\.env
    echo ✅ Created backend\.env (edit with your values)
)

if not exist frontend\.env (
    copy frontend\.env.example frontend\.env
    echo ✅ Created frontend\.env (edit with your values)
)

echo.
echo ============================================
echo ✅ Setup Complete!
echo.
echo Next steps:
echo.
echo 1. Edit backend\.env with your configuration:
echo    - DATABASE_URL
echo    - NFT_STORAGE_API_KEY
echo    - SOLANA_RPC_URL
echo.
echo 2. Edit frontend\.env with your configuration:
echo    - VITE_API_BASE_URL
echo    - VITE_NFT_STORAGE_API_KEY
echo.
echo 3. Start development servers:
echo    Terminal 1 (Backend):
echo    cd backend
echo    npm run dev
echo.
echo    Terminal 2 (Frontend):
echo    cd frontend
echo    npm run dev
echo.
echo 4. Open http://localhost:3000 in your browser
echo.
echo 📚 For detailed setup instructions, see docs/SETUP.md
echo.
pause

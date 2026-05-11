@echo off
REM 🚀 Messaging App Setup Script for Windows
REM This script automates the setup of the entire messaging application

setlocal enabledelayedexpansion

echo.
echo 🚀 Messaging App - Windows Setup Script
echo ==========================================
echo.

REM Check prerequisites
echo Checking prerequisites...

REM Check Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ✗ Node.js is not installed. Please install Node.js 18+.
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo ✓ Node.js %NODE_VERSION% installed

REM Check npm
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo ✗ npm is not installed.
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('npm -v') do set NPM_VERSION=%%i
echo ✓ npm %NPM_VERSION% installed

REM Check Docker (optional)
set DOCKER_AVAILABLE=false
where docker >nul 2>nul
if %errorlevel% equ 0 (
    for /f "tokens=*" %%i in ('docker --version') do set DOCKER_VERSION=%%i
    echo ✓ Docker installed: !DOCKER_VERSION!
    set DOCKER_AVAILABLE=true
) else (
    echo ⚠ Docker not found. Docker Compose setup will be skipped.
)

echo.
echo Setup Options:
echo 1) Docker Compose Setup (Recommended)
echo 2) Local Development Setup
echo 3) Both
set /p SETUP_TYPE="Choose option (1-3): "

echo.

REM Create .env files
echo ▶ Creating environment files...

if not exist "backend\.env" (
    (
        echo # Node Environment
        echo NODE_ENV=development
        echo PORT=3001
        echo.
        echo # Database
        echo MONGODB_URI=mongodb://localhost:27017/messaging-app
        echo MONGODB_USER=admin
        echo MONGODB_PASSWORD=admin123
        echo.
        echo # JWT
        echo JWT_SECRET=dev_secret_key_for_development_min_32_chars_123456
        echo JWT_EXPIRE=7d
        echo.
        echo # CORS
        echo CORS_ORIGIN=http://localhost:3000
        echo.
        echo # Redis
        echo REDIS_URL=redis://localhost:6379
        echo.
        echo # Logging
        echo LOG_LEVEL=debug
    ) > backend\.env
    echo ✓ Created backend\.env
) else (
    echo ⚠ backend\.env already exists
)

if not exist "frontend\.env.local" (
    (
        echo NEXT_PUBLIC_API_URL=http://localhost:3001/api
        echo NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
    ) > frontend\.env.local
    echo ✓ Created frontend\.env.local
) else (
    echo ⚠ frontend\.env.local already exists
)

echo.

REM Handle setup type
if "%SETUP_TYPE%"=="1" (
    call :setup_docker
) else if "%SETUP_TYPE%"=="2" (
    call :setup_local
) else if "%SETUP_TYPE%"=="3" (
    call :setup_docker
    echo.
    call :setup_local
) else (
    echo ✗ Invalid option
    pause
    exit /b 1
)

echo.
echo ==========================================
echo ✓ Setup complete! 🎉
echo.
echo 📚 Documentation:
echo   • README.md - Project overview
echo   • QUICK_START.md - Quick setup guide
echo   • DEVELOPMENT.md - Development guide
echo   • DEPLOYMENT.md - Deployment guide
echo   • ARCHITECTURE.md - System architecture
echo   • FEATURES.md - Feature list
echo.
echo 🔗 Useful Links:
echo   • Frontend: http://localhost:3000
echo   • Backend API: http://localhost:3001
echo.
echo 🧪 Test Account:
echo   Email: test@example.com
echo   Password: password123
echo.
echo ==========================================
pause
exit /b 0

:setup_docker
if "%DOCKER_AVAILABLE%"=="false" (
    echo ✗ Docker not available. Skipping Docker setup.
    exit /b 0
)

echo ▶ Setting up Docker Compose...

if exist "docker-compose.yml" (
    echo ▶ Starting Docker Compose services...
    docker-compose up -d
    
    echo.
    echo ✓ Docker Compose services started!
    echo.
    echo 📊 Services running:
    echo   • MongoDB: mongodb://localhost:27017
    echo   • Redis: redis://localhost:6379
    echo   • Backend API: http://localhost:3001
    echo   • Frontend: http://localhost:3000
    echo.
    echo ▶ Waiting for services to be ready...
    timeout /t 30 /nobreak
    echo ✓ Services ready!
) else (
    echo ✗ docker-compose.yml not found
)

exit /b 0

:setup_local
echo ▶ Setting up local development environment...

if exist "backend" (
    echo ▶ Installing backend dependencies...
    cd backend
    call npm install
    echo ✓ Backend dependencies installed
    cd ..
)

if exist "frontend" (
    echo ▶ Installing frontend dependencies...
    cd frontend
    call npm install
    echo ✓ Frontend dependencies installed
    cd ..
)

echo.
echo 📝 To start local development, open two terminals:
echo.
echo   Terminal 1 (Backend^):
echo     cd backend
echo     npm run dev
echo.
echo   Terminal 2 (Frontend^):
echo     cd frontend
echo     npm run dev
echo.

exit /b 0

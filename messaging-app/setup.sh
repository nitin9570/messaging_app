#!/bin/bash

# 🚀 Messaging App Setup Script
# This script automates the setup of the entire messaging application

set -e

echo "🚀 Messaging App - Complete Setup Script"
echo "=========================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}▶${NC} $1"
}

print_success() {
    echo -e "${GREEN}✓${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

# Check prerequisites
print_status "Checking prerequisites..."

# Check Node.js
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js 18+."
    exit 1
fi
print_success "Node.js $(node -v) installed"

# Check npm
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed."
    exit 1
fi
print_success "npm $(npm -v) installed"

# Check Docker (optional)
if command -v docker &> /dev/null; then
    print_success "Docker $(docker --version) installed"
    DOCKER_AVAILABLE=true
else
    print_warning "Docker not found. Docker Compose setup will be skipped."
    DOCKER_AVAILABLE=false
fi

echo ""
print_status "Setup Options:"
echo "1) Docker Compose Setup (Recommended)"
echo "2) Local Development Setup"
echo "3) Both"
read -p "Choose option (1-3): " SETUP_TYPE

echo ""

# Create .env files
create_env_files() {
    print_status "Creating environment files..."

    # Backend .env
    if [ ! -f "backend/.env" ]; then
        cat > backend/.env << 'EOF'
# Node Environment
NODE_ENV=development
PORT=3001

# Database
MONGODB_URI=mongodb://localhost:27017/messaging-app
MONGODB_USER=admin
MONGODB_PASSWORD=admin123

# JWT
JWT_SECRET=dev_secret_key_for_development_min_32_chars_123456
JWT_EXPIRE=7d

# CORS
CORS_ORIGIN=http://localhost:3000

# Redis
REDIS_URL=redis://localhost:6379

# Email (Optional)
SMTP_HOST=localhost
SMTP_PORT=1025
SMTP_USER=test@example.com
SMTP_PASS=password

# Rate Limiting
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX_REQUESTS=100

# Logging
LOG_LEVEL=debug
EOF
        print_success "Created backend/.env"
    else
        print_warning "backend/.env already exists"
    fi

    # Frontend .env.local
    if [ ! -f "frontend/.env.local" ]; then
        cat > frontend/.env.local << 'EOF'
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
EOF
        print_success "Created frontend/.env.local"
    else
        print_warning "frontend/.env.local already exists"
    fi
}

# Setup Docker Compose
setup_docker() {
    if [ "$DOCKER_AVAILABLE" = false ]; then
        print_error "Docker not available. Skipping Docker setup."
        return
    fi

    print_status "Setting up Docker Compose..."

    if [ -f "docker-compose.yml" ]; then
        print_status "Starting Docker Compose services..."
        docker-compose up -d

        echo ""
        print_success "Docker Compose services started!"
        echo ""
        echo "📊 Services running:"
        echo "  • MongoDB: mongodb://localhost:27017"
        echo "  • Redis: redis://localhost:6379"
        echo "  • Backend API: http://localhost:3001"
        echo "  • Frontend: http://localhost:3000"
        echo ""
        print_status "Waiting for services to be ready (30s)..."
        sleep 30
        print_success "Services ready!"
    else
        print_error "docker-compose.yml not found"
    fi
}

# Setup local development
setup_local() {
    print_status "Setting up local development environment..."

    # Backend setup
    if [ -d "backend" ]; then
        print_status "Installing backend dependencies..."
        cd backend
        npm install
        print_success "Backend dependencies installed"
        cd ..
    fi

    # Frontend setup
    if [ -d "frontend" ]; then
        print_status "Installing frontend dependencies..."
        cd frontend
        npm install
        print_success "Frontend dependencies installed"
        cd ..
    fi

    echo ""
    echo "📝 To start local development:"
    echo "  Terminal 1 (Backend):"
    echo "    cd backend"
    echo "    npm run dev"
    echo ""
    echo "  Terminal 2 (Frontend):"
    echo "    cd frontend"
    echo "    npm run dev"
    echo ""
}

# Main setup flow
echo ""

# Create environment files
create_env_files

echo ""

# Handle setup type
case $SETUP_TYPE in
    1)
        setup_docker
        ;;
    2)
        setup_local
        ;;
    3)
        setup_docker
        echo ""
        setup_local
        ;;
    *)
        print_error "Invalid option"
        exit 1
        ;;
esac

echo ""
echo "=========================================="
print_success "Setup complete! 🎉"
echo ""
echo "📚 Documentation:"
echo "  • README.md - Project overview"
echo "  • QUICK_START.md - Quick setup guide"
echo "  • DEVELOPMENT.md - Development guide"
echo "  • DEPLOYMENT.md - Deployment guide"
echo "  • ARCHITECTURE.md - System architecture"
echo "  • FEATURES.md - Feature list"
echo ""
echo "🔗 Useful Links:"
echo "  • Frontend: http://localhost:3000"
echo "  • Backend API: http://localhost:3001"
echo "  • API Docs: http://localhost:3001/api/docs"
echo ""
echo "🧪 Test Account:"
echo "  Email: test@example.com"
echo "  Password: password123"
echo ""
echo "Need help? Check the documentation or open an issue!"
echo "=========================================="

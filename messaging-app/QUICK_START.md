# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Option 1: Docker Compose (Recommended)

```bash
# Clone and navigate to project
cd messaging-app

# Copy environment file
cp .env.example .env

# Start everything
docker-compose up -d

# Access the app
# Frontend: http://localhost:3000
# Backend: http://localhost:3001
# MongoDB: localhost:27017
# Redis: localhost:6379
```

### Option 2: Local Development

#### Prerequisites

- Node.js 20+
- MongoDB running locally or Atlas
- Redis running locally or Upstash

#### Backend Setup

```bash
cd backend
npm install
npm run dev
# Runs on http://localhost:3001
```

#### Frontend Setup

```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:3000
```

#### Start Database Services

```bash
# MongoDB
docker run -d -p 27017:27017 --name mongodb mongo:7.0

# Redis
docker run -d -p 6379:6379 --name redis redis:7-alpine
```

## 📝 Environment Setup

1. Create `.env` in the root directory
2. Copy values from `.env.example`
3. Update with your credentials:
   - Database URLs
   - JWT secrets
   - Email credentials
   - Cloudinary keys
   - Firebase keys

## 🧪 Test the Application

### Login

```
Email: demo@example.com
Password: password123
```

### Create a Test User

Visit http://localhost:3000/register

### Send a Message

1. Login
2. Start a chat
3. Send a message - should appear in real-time

## 📦 Project Structure

```
messaging-app/
├── frontend/          # Next.js + TypeScript + Tailwind
├── backend/           # Express + Socket.IO + MongoDB
├── docker/            # Docker configurations
├── docker-compose.yml
└── .env.example
```

## 🔧 Available Commands

### Frontend

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run format       # Format code with Prettier
```

### Backend

```bash
npm run dev          # Start with nodemon
npm run build        # Compile TypeScript
npm run start        # Run compiled code
npm run lint         # Run ESLint
```

## 🌐 API Endpoints

### Authentication

- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get profile

### Chats

- `GET /api/chats` - List all chats
- `POST /api/chats` - Create new chat
- `POST /api/chats/messages` - Send message

### Users

- `GET /api/users/search` - Search users
- `POST /api/users/:id/block` - Block user
- `GET /api/users/blocked` - Get blocked users

### Calls

- `POST /api/calls` - Initiate call
- `PUT /api/calls/:id/end` - End call
- `GET /api/calls/history` - Call history

### Stories

- `POST /api/stories` - Create story
- `GET /api/stories` - Get all stories
- `PUT /api/stories/:id/view` - View story

## 🎯 Features Implemented

✅ Real-time messaging with Socket.IO
✅ User authentication with JWT
✅ Online/offline status
✅ Typing indicators
✅ Message status tracking
✅ User search
✅ Block/unblock users
✅ Stories/Status updates
✅ Call routing setup
✅ Notifications
✅ Dark/Light mode
✅ Responsive UI
✅ Framer Motion animations

## 📈 Scalability

- **Database**: MongoDB with indexing
- **Real-time**: Socket.IO with room management
- **Caching**: Redis-ready architecture
- **Media**: Cloudinary integration
- **Security**: JWT, rate limiting, helmet

## 🔐 Security Features

- ✅ JWT authentication
- ✅ Password hashing with bcrypt
- ✅ CORS protection
- ✅ Rate limiting
- ✅ Input validation
- ✅ Error handling
- ✅ SQL injection prevention

## 📱 Responsive Design

- ✅ Mobile responsive
- ✅ Tablet optimized
- ✅ Desktop layout
- ✅ Touch-friendly UI
- ✅ PWA-ready

## 🚀 Production Deployment

### Frontend (Vercel)

```bash
cd frontend
npm run build
# Deploy dist folder or use Vercel integration
```

### Backend (Heroku/Railway)

```bash
cd backend
npm run build
npm start
```

### Database

Use MongoDB Atlas or AWS DocumentDB

### Real-time

Deploy Socket.IO with your backend

## 📚 Documentation

- [Full README](./README.md)
- [API Documentation](./docs/API.md)
- [Architecture Guide](./docs/ARCHITECTURE.md)
- [Contributing Guide](./CONTRIBUTING.md)

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Kill process on port 3001
lsof -ti:3001 | xargs kill -9
```

### MongoDB Connection Error

```bash
# Verify MongoDB is running
docker ps | grep mongodb

# Restart MongoDB
docker restart mongodb
```

### Socket.IO Connection Failed

- Check CORS settings
- Verify backend is running
- Check browser console for errors

## 🤝 Support

- Documentation: Check README.md
- Issues: GitHub Issues
- Discussions: GitHub Discussions

---

**Happy coding! 🎉**

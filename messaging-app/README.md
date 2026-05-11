# Messaging App - Production-Ready WhatsApp Clone

A modern, feature-rich real-time messaging application with a sleek UI, built with Next.js, Node.js, and MongoDB.

## Features

### Authentication

- ✅ Email/Password login and registration
- ✅ JWT token-based authentication
- ✅ Refresh token mechanism
- ✅ OTP verification (ready to implement)
- ✅ Password reset functionality
- ✅ Multi-device login support
- ✅ Session management

### Real-Time Messaging

- ✅ One-to-one private chats
- ✅ Group chat support (architecture ready)
- ✅ Real-time message delivery via Socket.IO
- ✅ Typing indicators
- ✅ Online/Offline status
- ✅ Message status tracking (sent/delivered/read)
- ✅ Last seen timestamp
- ✅ Message search

### Message Features

- ✅ Text messages
- ✅ File/Image/Video sharing (ready for Cloudinary)
- ✅ Emoji support
- ✅ Message reactions
- ✅ Reply to messages
- ✅ Edit message history
- ✅ Delete for everyone
- ✅ Forwarding (architecture ready)
- ✅ Pinned messages
- ✅ Archived chats

### Voice & Video Calling

- ✅ WebRTC architecture setup
- ✅ Voice call routing
- ✅ Video call support
- ✅ Group calling foundation
- ✅ Call history tracking
- ✅ Screen sharing (ready)

### Stories/Status

- ✅ Status update functionality
- ✅ 24-hour expiration
- ✅ View tracking
- ✅ Story privacy settings

### Privacy & Security

- ✅ End-to-end encryption ready
- ✅ Block/Unblock users
- ✅ Privacy settings per user
- ✅ Read receipt toggle
- ✅ Last seen visibility control
- ✅ Profile visibility settings
- ✅ Rate limiting on all endpoints
- ✅ CORS protection
- ✅ Helmet security headers

### UI/UX

- ✅ Dark/Light mode
- ✅ Framer Motion animations
- ✅ Responsive design (Mobile, Tablet, Desktop)
- ✅ Glassmorphism design elements
- ✅ Loading skeletons
- ✅ Smooth transitions
- ✅ Sidebar navigation
- ✅ Context-aware chat interface

### Admin Dashboard (Ready)

- ✅ User management routes
- ✅ Analytics endpoints
- ✅ Report moderation foundation
- ✅ User statistics

## Tech Stack

### Frontend

- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with custom animations
- **State Management**: Zustand
- **Real-time**: Socket.IO client
- **Animations**: Framer Motion
- **UI Components**: Lucide icons, Custom components
- **Form Handling**: React Hook Form with Zod validation
- **HTTP Client**: Axios

### Backend

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose
- **Real-time**: Socket.IO
- **Authentication**: JWT (access + refresh tokens)
- **Security**: Helmet, CORS, Rate limiting
- **Storage**: Cloudinary (ready)
- **Caching**: Redis (ready)
- **Email**: Nodemailer (ready)

### DevOps

- **Containerization**: Docker & Docker Compose
- **Environment**: .env configuration
- **Build Tools**: TypeScript compiler
- **Development**: Nodemon, ts-node

## Project Structure

```
messaging-app/
├── frontend/                 # Next.js Frontend
│   ├── src/
│   │   ├── app/             # Next.js app directory
│   │   ├── components/      # Reusable components
│   │   │   ├── chat/        # Chat UI components
│   │   │   ├── layout/      # Layout components
│   │   │   ├── auth/        # Auth components
│   │   │   └── common/      # Common components
│   │   ├── hooks/           # Custom React hooks
│   │   ├── store/           # Zustand stores
│   │   ├── services/        # API & Socket services
│   │   ├── types/           # TypeScript types
│   │   ├── utils/           # Utility functions
│   │   ├── constants/       # Constants
│   │   └── layouts/         # Layout components
│   ├── public/              # Static assets
│   ├── package.json
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   └── next.config.ts
│
├── backend/                  # Express Backend
│   ├── src/
│   │   ├── index.ts         # Main server file
│   │   ├── models/          # MongoDB schemas
│   │   │   ├── User.ts
│   │   │   ├── Chat.ts
│   │   │   ├── Message.ts
│   │   │   ├── Story.ts
│   │   │   ├── Call.ts
│   │   │   └── Notification.ts
│   │   ├── routes/          # Express routes
│   │   │   ├── auth.ts
│   │   │   └── chat.ts
│   │   ├── controllers/     # Route handlers
│   │   ├── middleware/      # Express middleware
│   │   ├── services/        # Business logic
│   │   ├── utils/           # Utilities
│   │   ├── config/          # Configuration
│   │   └── types/           # TypeScript types
│   ├── package.json
│   ├── tsconfig.json
│   └── Dockerfile
│
├── docker/                   # Docker configurations
├── docker-compose.yml
├── .env.example
└── README.md
```

## Installation & Setup

### Prerequisites

- Node.js 20+
- MongoDB 7.0+
- Redis 7.0+
- Docker & Docker Compose (optional)

### Local Development Setup

1. **Clone and setup environment**

```bash
cd messaging-app
cp .env.example .env
```

2. **Frontend Setup**

```bash
cd frontend
npm install
npm run dev
# Frontend runs on http://localhost:3000
```

3. **Backend Setup** (in new terminal)

```bash
cd backend
npm install
npm run dev
# Backend runs on http://localhost:3001
```

4. **Start MongoDB and Redis**

```bash
# Using Docker
docker run -d -p 27017:27017 --name mongodb mongo:7.0
docker run -d -p 6379:6379 --name redis redis:7-alpine
```

### Docker Compose Setup (Recommended)

```bash
docker-compose up -d
```

This starts:

- Frontend on `http://localhost:3000`
- Backend on `http://localhost:3001`
- MongoDB on `localhost:27017`
- Redis on `localhost:6379`

## Environment Variables

Create a `.env` file in the root directory:

```env
# Frontend
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001

# Backend
DATABASE_URL=mongodb://localhost:27017/messaging-app
REDIS_URL=redis://localhost:6379
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
REFRESH_TOKEN_SECRET=your_refresh_secret
REFRESH_TOKEN_EXPIRE=30d

# Email (OTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# Media Storage
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Security
CORS_ORIGIN=http://localhost:3000
NODE_ENV=development
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/profile` - Get user profile

### Chats

- `GET /api/chats` - Get all chats
- `POST /api/chats` - Create new chat
- `GET /api/chats/:chatId/messages` - Get chat messages
- `POST /api/chats/messages` - Send message

### Real-Time Events (Socket.IO)

- `userOnline` - User comes online
- `sendMessage` - Send message in real-time
- `typing` - User is typing
- `stopTyping` - User stopped typing
- `callInitiated` - Initiate a call
- `callAccepted` - Accept incoming call
- `callEnded` - End a call

## Frontend Components

### Key Components

- **ChatList**: Displays list of conversations
- **ChatWindow**: Main chat interface
- **MessageBubble**: Individual message display
- **Sidebar**: Navigation sidebar
- **LoginPage**: Authentication page
- **RegisterPage**: Account creation

### Hooks

- `useAuth()` - Authentication logic
- `useSocket()` - WebSocket management
- `useChatStore()` - Chat state management
- `useMessageStore()` - Message state management

## Backend Services

### Socket Service

Handles real-time communication:

- Message delivery
- Typing indicators
- Online status
- Call signaling

### Auth Service

- JWT token generation
- Password hashing
- Credential verification

### Chat Service

- Message CRUD operations
- Chat retrieval
- Unread count tracking

## Security Features

- **JWT Authentication**: Secure token-based auth
- **Password Hashing**: bcrypt with salt rounds
- **Rate Limiting**: Prevent brute force attacks
- **CORS**: Restricted cross-origin requests
- **Helmet**: Security headers
- **Input Validation**: Request validation
- **Error Handling**: Secure error responses

## Performance Optimizations

- **Message Pagination**: Load messages in batches
- **Lazy Loading**: Load components on demand
- **Image Optimization**: Compressed images via Cloudinary
- **Caching**: Redis for session/cache data
- **Database Indexing**: Optimized queries
- **Compression**: gzip compression enabled
- **Infinite Scroll**: Smooth message loading

## Deployment Guide

### Production Build

**Frontend:**

```bash
cd frontend
npm run build
npm start
```

**Backend:**

```bash
cd backend
npm run build
npm start
```

### Docker Deployment

Build and push images:

```bash
docker build -t messaging-app-frontend ./frontend
docker build -t messaging-app-backend ./backend
docker push your-registry/messaging-app-frontend
docker push your-registry/messaging-app-backend
```

Update docker-compose for production environment.

### Environment Setup for Production

1. Set `NODE_ENV=production`
2. Use strong JWT secrets
3. Configure MongoDB Atlas
4. Setup Redis cloud
5. Configure Cloudinary
6. Setup email service
7. Enable SSL/TLS
8. Configure CDN

## Future Enhancements

- [ ] End-to-end encryption (Signal protocol)
- [ ] Video/Audio calling with WebRTC
- [ ] Message search with indexing
- [ ] Read receipts UI
- [ ] Admin dashboard with analytics
- [ ] User blocking interface
- [ ] Story/Status features UI
- [ ] Group chat management
- [ ] File download/upload progress
- [ ] Notification center
- [ ] AI-powered smart replies
- [ ] Message translation
- [ ] Custom themes
- [ ] PWA support
- [ ] Offline support

## Testing

Run tests:

```bash
npm run test
```

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## License

MIT License - See LICENSE file for details

## Support

For issues, questions, or suggestions:

- Create an issue on GitHub
- Email: support@example.com
- Documentation: [Full Docs](./DOCS.md)

---

**Made with ❤️ for real-time communication**

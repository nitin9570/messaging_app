# Architecture Guide

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     FRONTEND (Next.js)                       │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │         React Components + Tailwind CSS                 │ │
│  │  ┌──────────────────────────────────────────────────┐   │ │
│  │  │ Chat Interface │ Auth Pages │ Profile Manager    │   │ │
│  │  └──────────────────────────────────────────────────┘   │ │
│  └─────────────────────────────────────────────────────────┘ │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │         State Management (Zustand)                      │ │
│  │  ┌──────────────────────────────────────────────────┐   │ │
│  │  │ Auth │ Chat │ Message │ UI │ Notification Store │   │ │
│  │  └──────────────────────────────────────────────────┘   │ │
│  └─────────────────────────────────────────────────────────┘ │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │         Services & Hooks                                │ │
│  │  ┌──────────────────────────────────────────────────┐   │ │
│  │  │ API Client │ Socket Service │ Custom Hooks      │   │ │
│  │  └──────────────────────────────────────────────────┘   │ │
│  └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                            │
                    ┌───────┴────────┐
                    │    HTTP/REST   │
                    │  Socket.IO WS  │
                    └───────┬────────┘
                            │
┌─────────────────────────────────────────────────────────────┐
│                    BACKEND (Express)                         │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │            API Routes                                   │ │
│  │  ┌──────────────────────────────────────────────────┐   │ │
│  │  │ /auth │ /chats │ /calls │ /stories │ /users     │   │ │
│  │  └──────────────────────────────────────────────────┘   │ │
│  └─────────────────────────────────────────────────────────┘ │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │         Middleware Layer                                │ │
│  │  ┌──────────────────────────────────────────────────┐   │ │
│  │  │ Auth │ Validation │ Error │ Rate Limit │ CORS    │   │ │
│  │  └──────────────────────────────────────────────────┘   │ │
│  └─────────────────────────────────────────────────────────┘ │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │         Controllers & Services                          │ │
│  │  ┌──────────────────────────────────────────────────┐   │ │
│  │  │ AuthCtrl │ ChatCtrl │ CallCtrl │ StoryCtrl      │   │ │
│  │  └──────────────────────────────────────────────────┘   │ │
│  └─────────────────────────────────────────────────────────┘ │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │         Real-time Events (Socket.IO)                    │ │
│  │  ┌──────────────────────────────────────────────────┐   │ │
│  │  │ Messaging │ Calls │ Typing │ Notifications      │   │ │
│  │  └──────────────────────────────────────────────────┘   │ │
│  └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                            │
                    ┌───────┴────────┐
                    │   MongoDB      │
                    │   Redis        │
                    └────────────────┘
```

## Data Flow

### Message Sending Flow

```
User Types Message
        ↓
Submit Handler
        ↓
Create Message Object
        ↓
Emit Socket Event (sendMessage)
        ↓
Backend Socket Listener
        ↓
Save to MongoDB
        ↓
Broadcast to Recipients
        ↓
Update UI (Zustand Store)
        ↓
Display in Chat
```

### Authentication Flow

```
User Registers
        ↓
Validate Input
        ↓
Hash Password (bcrypt)
        ↓
Create User in DB
        ↓
Generate JWT Token
        ↓
Store Token in Frontend
        ↓
Access Protected Routes
```

### Real-time Call Flow

```
Initiator Calls
        ↓
Emit callInitiated Event
        ↓
Backend Finds Recipient
        ↓
Send Notification
        ↓
Recipient Accepts
        ↓
Exchange WebRTC Signals
        ↓
Establish Connection
        ↓
Stream Audio/Video
```

## Technology Stack Details

### Frontend Stack

- **Next.js 14**: Server & Client rendering
- **TypeScript**: Type safety
- **Zustand**: Lightweight state management
- **Socket.IO Client**: Real-time communication
- **Tailwind CSS**: Styling
- **Framer Motion**: Animations
- **React Hook Form**: Form management
- **Axios**: HTTP client

### Backend Stack

- **Express.js**: Web framework
- **TypeScript**: Type safety
- **Socket.IO**: Real-time communication
- **MongoDB**: Document database
- **Mongoose**: ODM
- **JWT**: Authentication
- **bcrypt**: Password hashing
- **Redis**: Caching (ready)
- **Multer**: File uploads

### Infrastructure

- **Docker**: Containerization
- **Docker Compose**: Orchestration
- **MongoDB Atlas**: Cloud database
- **Cloudinary**: Media storage
- **Redis Cloud**: Caching service

## Database Schema

### User Collection

```javascript
{
  _id: ObjectId,
  email: String (unique),
  username: String,
  password: String (hashed),
  profilePicture: URL,
  isOnline: Boolean,
  lastSeen: DateTime,
  blockedUsers: [ObjectId],
  privacySettings: {
    lastSeenVisibility: String,
    readReceipts: Boolean
  }
}
```

### Chat Collection

```javascript
{
  _id: ObjectId,
  type: 'private' | 'group',
  participants: [ObjectId],
  lastMessage: ObjectId,
  lastMessageTime: DateTime,
  isPinned: Boolean,
  isArchived: Boolean
}
```

### Message Collection

```javascript
{
  _id: ObjectId,
  chatId: ObjectId,
  senderId: ObjectId,
  content: String,
  messageType: String,
  status: 'sent' | 'delivered' | 'read',
  readBy: [{ userId, readAt }],
  reactions: [{ emoji, users }],
  createdAt: DateTime
}
```

## API Patterns

### Request/Response Format

```javascript
// Success Response
{
  success: true,
  message: "Operation successful",
  data: { ... }
}

// Error Response
{
  success: false,
  statusCode: 400,
  message: "Error description"
}
```

### Authentication

```javascript
// Header
Authorization: "Bearer <JWT_TOKEN>"

// Token Payload
{
  userId: "user_id",
  iat: timestamp,
  exp: timestamp
}
```

## Socket.IO Events

### Client → Server

- `userOnline` - User comes online
- `sendMessage` - Send message
- `typing` - User typing
- `callInitiated` - Start call

### Server → Client

- `receiveMessage` - New message
- `userOnline` - User online
- `incomingCall` - Incoming call

## Performance Optimization

### Frontend

- Code splitting with Next.js
- Image optimization
- Lazy loading components
- Zustand for efficient state
- Memoization with React.memo

### Backend

- Database indexing
- Query optimization
- Connection pooling
- Gzip compression
- Rate limiting

### Database

- Indexes on frequently queried fields
- Proper schema design
- Connection pooling
- Aggregation pipelines

## Security Measures

### Authentication

- JWT with expiration
- Refresh token rotation
- Secure password hashing

### Authorization

- Role-based access control (ready)
- Resource ownership validation
- Privacy settings enforcement

### Data Protection

- CORS headers
- Helmet security headers
- Input validation & sanitization
- Rate limiting

### Transport

- HTTPS (production)
- Secure WebSocket
- CSRF tokens

## Scalability Considerations

### Current Architecture

- Vertical scaling (single server)
- In-memory state management

### Future Improvements

- Horizontal scaling with Redis
- Database replication
- Message queuing (Bull)
- Microservices architecture
- Load balancing

## Monitoring & Logging

### Implemented

- Console logging
- Error tracking
- Health check endpoints

### Ready to Add

- Winston logging
- Sentry error tracking
- DataDog monitoring
- ELK stack

---

This architecture supports both MVP features and enterprise-scale deployment.

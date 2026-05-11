# 🚀 Complete Development Guide - WhatsApp Messaging App

## Table of Contents

1. [Project Structure](#project-structure)
2. [Getting Started](#getting-started)
3. [Frontend Components](#frontend-components)
4. [Backend Architecture](#backend-architecture)
5. [Real-Time Features](#real-time-features)
6. [Database Schema](#database-schema)
7. [API Documentation](#api-documentation)
8. [Deployment](#deployment)

## Project Structure

```
messaging-app/
├── frontend/                    # Next.js 14 application
│   ├── src/
│   │   ├── app/                # Pages and layouts
│   │   │   ├── page.tsx        # Main chat interface
│   │   │   ├── login/          # Authentication
│   │   │   ├── register/       # User registration
│   │   │   ├── settings/       # User settings
│   │   │   └── calls/          # Call history (TODO)
│   │   ├── components/
│   │   │   ├── chat/           # Chat-related components
│   │   │   ├── auth/           # Auth components
│   │   │   ├── layout/         # Layout components
│   │   │   ├── story/          # Story/Status components
│   │   │   └── common/         # Shared components
│   │   ├── hooks/              # Custom React hooks
│   │   ├── services/           # API and Socket.IO
│   │   ├── store/              # Zustand state management
│   │   ├── types/              # TypeScript definitions
│   │   └── utils/              # Helper functions
│   ├── public/                 # Static files
│   ├── tailwind.config.ts      # Tailwind configuration
│   └── package.json            # Dependencies
│
├── backend/                     # Express.js API
│   ├── src/
│   │   ├── models/             # Mongoose schemas
│   │   ├── controllers/        # Request handlers
│   │   ├── routes/             # API routes
│   │   ├── middleware/         # Express middleware
│   │   ├── services/           # Business logic
│   │   ├── utils/              # Utilities
│   │   ├── config/             # Configuration
│   │   └── index.ts            # Express app + Socket.IO
│   ├── Dockerfile              # Docker image
│   └── package.json            # Dependencies
│
├── docker-compose.yml          # Multi-container orchestration
├── README.md                   # Project documentation
├── QUICK_START.md              # Quick setup guide
└── ARCHITECTURE.md             # Technical architecture
```

## Getting Started

### Prerequisites

- Node.js 18+
- Docker & Docker Compose (for containerized setup)
- MongoDB 7.0
- Redis 7.0

### Local Development Setup

#### 1. Install Dependencies

**Frontend:**

```bash
cd frontend
npm install
```

**Backend:**

```bash
cd backend
npm install
```

#### 2. Environment Setup

**Backend (.env):**

```env
MONGODB_URI=mongodb://localhost:27017/messaging-app
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000
NODE_ENV=development
PORT=3001
REDIS_URL=redis://localhost:6379
```

**Frontend (.env.local):**

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
```

#### 3. Start Services

**Using Docker Compose (Recommended):**

```bash
docker-compose up -d
```

This starts:

- MongoDB on port 27017
- Redis on port 6379
- Backend on port 3001
- Frontend on port 3000

**Manual Setup:**

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### Test Credentials

```
Email: test@example.com
Password: password123
```

## Frontend Components

### Core Components

#### 1. **ChatWindow.tsx**

Main chat interface with message display and input.

**Features:**

- Real-time message display
- Typing indicators
- Message delivery status
- Voice/video call buttons
- File upload integration

**Props:**

```typescript
interface ChatWindowProps {
  onCall?: () => void;
}
```

#### 2. **ChatList.tsx**

Sidebar displaying all conversations.

**Features:**

- Search functionality
- Unread message badges
- Last message preview
- Create new chat button

#### 3. **Sidebar.tsx**

Left navigation with main controls.

**Features:**

- Theme toggle
- New chat/group creation
- Stories/Status access
- Notifications center
- Settings navigation
- Logout functionality

#### 4. **StoryCreator.tsx** & **StoryViewer.tsx**

Status/Story features similar to WhatsApp.

**Features:**

- Text stories with color backgrounds
- Image uploads
- Auto-expiry (24 hours)
- View tracking

#### 5. **CallInterface.tsx**

Voice and video call interface.

**Features:**

- Call type selection (voice/video)
- Call duration tracking
- Mute/camera controls
- Call quality indicator

#### 6. **NotificationCenter.tsx**

Real-time notification management.

**Features:**

- Notification type filtering
- Mark as read functionality
- Delete notifications
- Category-based icons

### Hooks

#### `useAuth()`

Authentication hook for login/register.

```typescript
const { login, register, logout, loading, error } = useAuth();

// Login
await login(email, password);

// Register
await register(email, password, username);

// Logout
logout();
```

#### `useChat()`

Chat operations hook.

```typescript
const { createChat, getChats, getMessages, sendMessage, loading } = useChat();

// Get all chats
const chats = await getChats();

// Create private chat
const chat = await createChat(userId);

// Get messages (paginated)
const messages = await getMessages(chatId, page, limit);

// Send message
const message = await sendMessage(chatId, content, messageType);
```

#### `useSocket()`

Real-time messaging via Socket.IO.

```typescript
const { sendMessage, sendTyping, stopTyping, isConnected } = useSocket(userId);

// Send message
sendMessage(chatId, messageData);

// Typing indicators
sendTyping(chatId);
stopTyping(chatId);
```

#### `useUser()`

User search and privacy controls.

```typescript
const { searchUsers, blockUser, unblockUser, updateProfile } = useUser();

// Search users
const results = await searchUsers(query);

// Block/unblock
await blockUser(userId);
await unblockUser(userId);

// Update profile
await updateProfile({ username, bio, status, profilePicture });
```

#### `useNotification()`

Notification management.

```typescript
const { getNotifications, markAsRead, markAllAsRead, deleteNotification } =
  useNotification();
```

#### `useCall()`

Voice/video call management.

```typescript
const { initiateCall, endCall, getCallHistory } = useCall();

// Initiate call
const call = await initiateCall(recipientId, "voice" | "video");

// End call
await endCall(callId);

// Get history
const history = await getCallHistory();
```

## Backend Architecture

### Models

#### User Model

```typescript
interface IUser {
  _id: ObjectId;
  username: string;
  email: string;
  password: string;
  profilePicture?: string;
  status?: string;
  bio?: string;
  isOnline: boolean;
  lastSeen: Date;
  devices: Device[];
  privacySettings: PrivacySettings;
  blockedUsers: ObjectId[];
  twoFactorEnabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

#### Chat Model

```typescript
interface IChat {
  _id: ObjectId;
  participants: ObjectId[];
  type: "private" | "group";
  name?: string;
  groupPicture?: string;
  lastMessage?: IMessage;
  lastMessageTime: Date;
  unreadCount: Map<string, number>;
  isPinned: boolean;
  isArchived: boolean;
  settings?: GroupSettings;
  admins?: ObjectId[];
}
```

#### Message Model

```typescript
interface IMessage {
  _id: ObjectId;
  chatId: ObjectId;
  senderId: ObjectId;
  content: string;
  messageType: "text" | "image" | "video" | "audio" | "document" | "location";
  status: "sent" | "delivered" | "read";
  readBy: ReadReceipt[];
  reactions: Reaction[];
  replyTo?: ObjectId;
  editHistory: EditRecord[];
  isDeleted: boolean;
  deletedFor: ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}
```

### Controllers

#### Auth Controller

- `authRegister()` - User registration with password hashing
- `authLogin()` - JWT token generation
- `authLogout()` - Session cleanup
- `getProfile()` - User profile retrieval

#### Chat Controller

- `getChats()` - Fetch all user chats
- `createChat()` - Create or retrieve private chat
- `getChatMessages()` - Paginated message retrieval
- `sendMessage()` - Create and broadcast new message

#### User Controller

- `searchUsers()` - Case-insensitive user search
- `blockUser()` - Add to blocked list
- `unblockUser()` - Remove from blocked list
- `updateProfile()` - Update user information
- `updatePrivacySettings()` - Modify privacy controls

#### Call Controller

- `initiateCall()` - Create call record and notify recipient
- `endCall()` - Terminate call and calculate duration
- `getCallHistory()` - Retrieve call logs

#### Notification Controller

- `getNotifications()` - Paginated notification retrieval
- `markAsRead()` - Mark single notification as read
- `markAllAsRead()` - Bulk mark all as read
- `deleteNotification()` - Remove notification

### Middleware

#### Auth Middleware

Validates JWT tokens and attaches userId to request.

```typescript
app.use("/api/chats", authMiddleware);
```

#### Error Handler

Global error handling with proper HTTP status codes.

```typescript
app.use(globalErrorHandler);
```

#### Rate Limiter

Prevents abuse with configurable rate limits.

```typescript
app.use(rateLimiter);
```

### Real-Time Features (Socket.IO)

```typescript
// Connection Events
socket.on("userOnline", (userId) => {
  // Add to online users map
  // Update user isOnline status in DB
  // Broadcast to room
});

socket.on("userOffline", (userId) => {
  // Remove from online users
  // Update lastSeen
});

// Messaging Events
socket.on("sendMessage", (data) => {
  // Validate and save to DB
  // Broadcast to chat room
  io.to(chatId).emit("receiveMessage", message);
});

socket.on("messageRead", (data) => {
  // Update message read status
  // Notify sender
});

// Typing Events
socket.on("typing", (chatId) => {
  // Broadcast to room excluding sender
  socket.to(chatId).emit("userTyping", { userId });
});

// Call Events
socket.on("callInitiated", (data) => {
  // Route to recipient socket
  io.to(recipientSocketId).emit("incomingCall", callData);
});

socket.on("callSignal", (signal) => {
  // WebRTC signal routing
  io.to(targetUserId).emit("callSignal", signal);
});
```

## Real-Time Features

### WebSocket Architecture

```
Client (Frontend)
    ↓ Socket.IO Connection
Backend Server (Express + Socket.IO)
    ↓
    ├── Message Handling
    ├── Presence Management
    ├── Call Signaling
    └── Notification Broadcasting
    ↓
Database (MongoDB + Redis Cache)
```

### Event Flow

**Message Sending:**

1. User types and sends message via UI
2. Message emitted via Socket.IO to backend
3. Backend validates and saves to MongoDB
4. Backend broadcasts to chat room
5. All connected participants receive update
6. Frontend updates UI reactively

**Typing Indicators:**

1. User starts typing → emit `typing` event (with 3s debounce)
2. Backend broadcasts to room
3. Other participants see typing indicator
4. User stops typing after 3s timeout
5. Emit `stopTyping` event
6. Typing indicator hidden

**Call Flow:**

1. Initiator calls `initiateCall(recipientId, type)`
2. Backend creates Call document
3. Backend routes `incomingCall` to recipient via Socket.IO
4. Recipient sees call notification
5. Recipient accepts/declines
6. WebRTC signals exchanged
7. Peer connection established
8. Media stream flows peer-to-peer
9. `callEnded` event updates UI and DB

## Database Schema

### Indexes

```typescript
// User
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ phoneNumber: 1 }, { sparse: true });
db.users.createIndex({ username: 1 });

// Message
db.messages.createIndex({ chatId: 1, createdAt: -1 });
db.messages.createIndex({ senderId: 1 });

// Chat
db.chats.createIndex({ participants: 1, lastMessageTime: -1 });

// Story (TTL Index - auto-delete after 24h)
db.stories.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
```

## API Documentation

### Authentication Endpoints

```
POST   /api/auth/register         - Create new account
POST   /api/auth/login            - User login
POST   /api/auth/logout           - User logout
GET    /api/auth/profile          - Get current user
PUT    /api/auth/refresh          - Refresh JWT token
```

### Chat Endpoints

```
GET    /api/chats                 - Get all chats
POST   /api/chats                 - Create new chat
GET    /api/chats/:chatId         - Get chat details
GET    /api/chats/:chatId/messages - Get messages (paginated)
POST   /api/chats/messages        - Send message
PUT    /api/chats/messages/:msgId - Edit message
DELETE /api/chats/messages/:msgId - Delete message
```

### User Endpoints

```
GET    /api/users/search          - Search users
POST   /api/users/:userId/block   - Block user
POST   /api/users/:userId/unblock - Unblock user
GET    /api/users/blocked         - Get blocked users
PUT    /api/users/profile         - Update profile
PUT    /api/users/privacy         - Update privacy settings
```

### Call Endpoints

```
POST   /api/calls                 - Initiate call
PUT    /api/calls/:callId/end     - End call
GET    /api/calls/history         - Get call history
```

### Notification Endpoints

```
GET    /api/notifications         - Get notifications (paginated)
PUT    /api/notifications/:id/read - Mark as read
PUT    /api/notifications/mark-all-read - Mark all as read
DELETE /api/notifications/:id     - Delete notification
```

## Deployment

### Docker Deployment

**Build images:**

```bash
docker build -t messaging-app-frontend ./frontend
docker build -t messaging-app-backend ./backend
```

**Deploy with compose:**

```bash
docker-compose -f docker-compose.yml up -d
```

### Production Environment Variables

**Backend (.env.production):**

```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/messaging-app
JWT_SECRET=production_secret_key_min_32_chars
CORS_ORIGIN=https://yourdomain.com
REDIS_URL=redis://redis-host:6379
SMTP_HOST=smtp.gmail.com
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

**Frontend (.env.production):**

```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NEXT_PUBLIC_SOCKET_URL=https://api.yourdomain.com
```

### MongoDB Atlas Setup

1. Create cluster at [mongodb.com](https://mongodb.com)
2. Get connection string
3. Add to `.env.production`
4. Enable network access

### Vercel Deployment (Frontend)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Railway/Fly.io Deployment (Backend)

Follow service-specific deployment docs.

---

## Next Steps

- [ ] Implement WebRTC for voice/video calls
- [ ] Add message encryption (E2E)
- [ ] Implement Cloudinary integration for media
- [ ] Add push notifications
- [ ] Create admin dashboard
- [ ] Implement group chat features
- [ ] Add AI-powered features (smart replies, translation)
- [ ] Setup CI/CD pipeline

---

For detailed architecture and system design, see [ARCHITECTURE.md](./ARCHITECTURE.md)

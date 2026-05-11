import express, { Request, Response } from "express";
import http from "http";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import "express-async-errors";
import { Server as SocketIOServer } from "socket.io";
import mongoose from "mongoose";

import config from "@/config";
import authRoutes from "@/routes/auth";
import chatRoutes from "@/routes/chat";
import callRoutes from "@/routes/call";
import storyRoutes from "@/routes/story";
import userRoutes from "@/routes/user";
import notificationRoutes from "@/routes/notification";
import { errorHandler } from "@/middleware/errorHandler";
import { limiter } from "@/middleware/rateLimiter";
import User from "@/models/User";

const app = express();
const server = http.createServer(app);
const allowedOrigins = config.CORS_ORIGIN.split(",").map((origin) =>
  origin.trim(),
);
const allowOrigin = (origin?: string) => {
  if (!origin || allowedOrigins.includes(origin)) {
    return true;
  }

  return /^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.|10\.|172\.(1[6-9]|2\d|3[0-1])\.)/.test(
    origin,
  );
};

const io = new SocketIOServer(server, {
  cors: {
    origin: (origin, callback) => callback(null, allowOrigin(origin)),
    methods: ["GET", "POST"],
  },
  transports: ["websocket", "polling"],
});

// Middleware
app.use(helmet());
app.use(compression());
app.use(
  cors({
    origin: (origin, callback) => callback(null, allowOrigin(origin)),
  }),
);
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use(limiter);

// Database Connection
mongoose
  .connect(config.MONGODB_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/chats", chatRoutes);
app.use("/api/calls", callRoutes);
app.use("/api/stories", storyRoutes);
app.use("/api/users", userRoutes);
app.use("/api/notifications", notificationRoutes);

// Health check
app.get("/health", (req: Request, res: Response) => {
  res.json({ status: "Server is running", timestamp: new Date() });
});

app.get("/api/health", (req: Request, res: Response) => {
  res.json({
    status: "OK",
    uptime: process.uptime(),
    timestamp: new Date(),
    mongodb:
      mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

// Socket.IO Events
const onlineUsers = new Map<string, string>();
const userSockets = new Map<string, Set<string>>();

io.on("connection", (socket) => {
  console.log("📱 New connection:", socket.id);

  socket.on("joinChat", ({ chatId }) => {
    if (chatId) {
      socket.join(chatId);
    }
  });

  socket.on("leaveChat", ({ chatId }) => {
    if (chatId) {
      socket.leave(chatId);
    }
  });

  socket.on("userOnline", (userId: string) => {
    onlineUsers.set(userId, socket.id);

    if (!userSockets.has(userId)) {
      userSockets.set(userId, new Set());
    }
    userSockets.get(userId)!.add(socket.id);

    User.findByIdAndUpdate(userId, { isOnline: true }).catch(console.error);
    io.emit("userOnline", { userId, socketId: socket.id });
  });

  socket.on("userOffline", (userId: string) => {
    onlineUsers.delete(userId);
    userSockets.delete(userId);
    User.findByIdAndUpdate(userId, {
      isOnline: false,
      lastSeen: new Date(),
    }).catch(console.error);
    io.emit("userOffline", userId);
  });

  // Messaging Events
  socket.on("sendMessage", (data) => {
    console.log("📨 Message:", data);
    socket.to(data.chatId).emit("receiveMessage", data.message);
  });

  socket.on("messageRead", (data) => {
    io.to(data.chatId).emit("messageReadNotification", data);
  });

  socket.on("typing", (data) => {
    socket.broadcast
      .to(data.chatId)
      .emit("userTyping", { userId: data.userId });
  });

  socket.on("stopTyping", (data) => {
    socket.broadcast
      .to(data.chatId)
      .emit("userStoppedTyping", { userId: data.userId });
  });

  // Call Events
  socket.on("callInitiated", (data) => {
    console.log("📞 Call initiated:", data);
    const recipientSocketId = onlineUsers.get(data.recipientId);
    if (recipientSocketId) {
      io.to(recipientSocketId).emit("incomingCall", data);
    }
  });

  socket.on("callAccepted", (data) => {
    console.log("✅ Call accepted:", data);
    const callerSocketId = onlineUsers.get(data.callerId);
    if (callerSocketId) {
      io.to(callerSocketId).emit("callAccepted", data);
    }
  });

  socket.on("callDeclined", (data) => {
    const callerSocketId = onlineUsers.get(data.callerId);
    if (callerSocketId) {
      io.to(callerSocketId).emit("callDeclined", data);
    }
  });

  socket.on("callEnded", (data) => {
    io.emit("callEnded", data);
  });

  socket.on("callSignal", (data) => {
    const targetSocketId = onlineUsers.get(data.to);
    if (targetSocketId) {
      io.to(targetSocketId).emit("callSignal", {
        from: data.from,
        signal: data.signal,
      });
    }
  });

  // Notification Events
  socket.on("notification", (data) => {
    const targetSocketId = onlineUsers.get(data.userId);
    if (targetSocketId) {
      io.to(targetSocketId).emit("notification", data);
    }
  });

  socket.on("disconnect", () => {
    console.log("🔌 User disconnected:", socket.id);
    // Clean up user
    for (const [userId, socketId] of onlineUsers) {
      if (socketId === socket.id) {
        onlineUsers.delete(userId);
        userSockets.delete(userId);
        User.findByIdAndUpdate(userId, {
          isOnline: false,
          lastSeen: new Date(),
        }).catch(console.error);
        io.emit("userOffline", userId);
        break;
      }
    }
  });
});

// Error handling
app.use(errorHandler);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM received, shutting down gracefully...");
  server.close(() => {
    console.log("Server closed");
    mongoose.connection.close();
    process.exit(0);
  });
});

// Server startup
const PORT = config.PORT || 3001;
server.listen(PORT, () => {
  console.log(`
🚀 Server running on port ${PORT}
📍 Environment: ${config.NODE_ENV}
🔗 CORS Origin: ${config.CORS_ORIGIN}
  `);
});

export { app, server, io };

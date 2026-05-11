// User Types
export interface User {
  _id: string;
  phoneNumber?: string;
  email: string;
  username: string;
  profilePicture?: string;
  status?: string;
  bio?: string;
  isOnline: boolean;
  lastSeen: Date;
  blockedUsers: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile extends User {
  devices: Device[];
  twoFactorEnabled: boolean;
  privacySettings: PrivacySettings;
}

export interface Device {
  _id: string;
  deviceName: string;
  deviceType: string;
  lastActive: Date;
  isCurrentDevice: boolean;
}

// Chat Types
export interface Chat {
  _id: string;
  type: 'private' | 'group';
  participants: string[];
  lastMessage?: Message;
  lastMessageTime: Date;
  unreadCount: number;
  isPinned: boolean;
  isArchived: boolean;
  name?: string;
  groupPicture?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Message {
  _id: string;
  chatId: string;
  senderId: string;
  content: string;
  messageType: 'text' | 'image' | 'video' | 'audio' | 'document' | 'location';
  mediaUrl?: string;
  mediaSize?: number;
  status: 'sent' | 'delivered' | 'read';
  readBy: Array<{ userId: string; readAt: Date }>;
  replyTo?: string;
  reactions: Array<{ emoji: string; users: string[] }>;
  isDeleted: boolean;
  deletedFor?: string[];
  editedAt?: Date;
  editHistory?: EditHistory[];
  createdAt: Date;
  updatedAt: Date;
}

export interface EditHistory {
  editedContent: string;
  editedAt: Date;
}

// Group Chat Types
export interface GroupChat extends Chat {
  admin: string;
  admins: string[];
  description?: string;
  settings: GroupSettings;
}

export interface GroupSettings {
  allowOnlyAdminsToSend: boolean;
  allowMembersToAddMembers: boolean;
  disappearingMessagesTimeout?: number;
}

// Status/Story Types
export interface Story {
  _id: string;
  userId: string;
  type: 'text' | 'image' | 'video';
  content: string;
  mediaUrl?: string;
  viewedBy: Array<{ userId: string; viewedAt: Date }>;
  expiresAt: Date;
  createdAt: Date;
}

// Call Types
export interface Call {
  _id: string;
  callerId: string;
  recipientId: string;
  chatId: string;
  type: 'voice' | 'video' | 'group';
  status: 'ringing' | 'accepted' | 'declined' | 'missed' | 'ended';
  startTime?: Date;
  endTime?: Date;
  duration?: number;
  participants?: string[];
  createdAt: Date;
}

// Privacy Settings
export interface PrivacySettings {
  lastSeenVisibility: 'everyone' | 'contacts' | 'nobody';
  profilePhotoVisibility: 'everyone' | 'contacts' | 'nobody';
  statusVisibility: 'everyone' | 'contacts' | 'nobody';
  readReceipts: boolean;
  onlineStatus: boolean;
}

// Authentication Types
export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

export interface OTPRequest {
  phoneNumber?: string;
  email?: string;
}

export interface OTPVerify {
  phoneNumber?: string;
  email?: string;
  otp: string;
}

export interface QRLoginResponse {
  qrCode: string;
  sessionId: string;
}

// Notification Types
export interface Notification {
  _id: string;
  userId: string;
  type: 'message' | 'call' | 'status' | 'friend' | 'system';
  title: string;
  body: string;
  data: Record<string, any>;
  isRead: boolean;
  createdAt: Date;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

// Pagination
export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  limit: number;
  totalPages: number;
  totalItems: number;
}

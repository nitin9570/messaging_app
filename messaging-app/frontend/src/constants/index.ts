export const API_ENDPOINTS = {
  // Auth
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    VERIFY_OTP: '/auth/verify-otp',
    RESEND_OTP: '/auth/resend-otp',
    QR_LOGIN: '/auth/qr-login',
    VERIFY_QR: '/auth/verify-qr',
    LOGOUT: '/auth/logout',
    REFRESH_TOKEN: '/auth/refresh-token',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    ENABLE_2FA: '/auth/2fa/enable',
    VERIFY_2FA: '/auth/2fa/verify',
  },

  // Users
  USERS: {
    GET_PROFILE: '/users/profile',
    UPDATE_PROFILE: '/users/profile',
    SEARCH: '/users/search',
    GET_BY_ID: '/users/:id',
    BLOCK_USER: '/users/:id/block',
    UNBLOCK_USER: '/users/:id/unblock',
    GET_BLOCKED: '/users/blocked',
    UPDATE_STATUS: '/users/status',
    UPDATE_LAST_SEEN: '/users/last-seen',
    GET_DEVICES: '/users/devices',
  },

  // Chats
  CHATS: {
    GET_ALL: '/chats',
    GET_BY_ID: '/chats/:id',
    CREATE: '/chats',
    DELETE: '/chats/:id',
    ARCHIVE: '/chats/:id/archive',
    PIN: '/chats/:id/pin',
    SEARCH: '/chats/search',
  },

  // Messages
  MESSAGES: {
    GET_BY_CHAT: '/messages/chat/:chatId',
    CREATE: '/messages',
    UPDATE: '/messages/:id',
    DELETE: '/messages/:id',
    DELETE_FOR_EVERYONE: '/messages/:id/delete-for-everyone',
    MARK_AS_READ: '/messages/:id/mark-read',
    ADD_REACTION: '/messages/:id/reactions',
  },

  // Groups
  GROUPS: {
    CREATE: '/groups',
    GET_BY_ID: '/groups/:id',
    UPDATE: '/groups/:id',
    DELETE: '/groups/:id',
    ADD_MEMBER: '/groups/:id/members',
    REMOVE_MEMBER: '/groups/:id/members/:memberId',
    LEAVE: '/groups/:id/leave',
  },

  // Stories
  STORIES: {
    GET_ALL: '/stories',
    CREATE: '/stories',
    DELETE: '/stories/:id',
    VIEW: '/stories/:id/view',
    GET_VIEWERS: '/stories/:id/viewers',
  },

  // Calls
  CALLS: {
    GET_HISTORY: '/calls/history',
    CREATE: '/calls',
    UPDATE: '/calls/:id',
    END: '/calls/:id/end',
    DECLINE: '/calls/:id/decline',
  },

  // Media
  MEDIA: {
    UPLOAD: '/media/upload',
    DELETE: '/media/:id',
  },

  // Notifications
  NOTIFICATIONS: {
    GET_ALL: '/notifications',
    MARK_READ: '/notifications/:id/read',
    MARK_ALL_READ: '/notifications/mark-all-read',
    DELETE: '/notifications/:id',
  },

  // Admin
  ADMIN: {
    GET_ANALYTICS: '/admin/analytics',
    GET_USERS: '/admin/users',
    GET_REPORTS: '/admin/reports',
    BAN_USER: '/admin/users/:id/ban',
    UNBAN_USER: '/admin/users/:id/unban',
    DELETE_MESSAGE: '/admin/messages/:id',
  },
};

export const SOCKET_EVENTS = {
  // Connection
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',

  // Messages
  JOIN_CHAT: 'joinChat',
  LEAVE_CHAT: 'leaveChat',
  SEND_MESSAGE: 'sendMessage',
  RECEIVE_MESSAGE: 'receiveMessage',
  MESSAGE_DELIVERED: 'messageDelivered',
  MESSAGE_READ: 'messageRead',
  TYPING: 'typing',
  STOP_TYPING: 'stopTyping',

  // Online Status
  USER_ONLINE: 'userOnline',
  USER_OFFLINE: 'userOffline',
  GET_ONLINE_USERS: 'getOnlineUsers',

  // Calls
  CALL_INITIATED: 'callInitiated',
  CALL_ACCEPTED: 'callAccepted',
  CALL_DECLINED: 'callDeclined',
  CALL_ENDED: 'callEnded',
  CALL_SIGNAL: 'callSignal',

  // Notifications
  NOTIFICATION: 'notification',
  NOTIFICATION_READ: 'notificationRead',

  // Reactions
  MESSAGE_REACTION: 'messageReaction',
};

export const STORAGE_KEYS = {
  USER: 'user',
  TOKEN: 'token',
  REFRESH_TOKEN: 'refreshToken',
  THEME: 'theme',
  CHATS: 'chats',
  MESSAGES_CACHE: 'messagesCache',
  DRAFT_MESSAGES: 'draftMessages',
};

export const TOAST_MESSAGES = {
  LOGIN_SUCCESS: 'Logged in successfully!',
  LOGIN_FAILED: 'Login failed. Please try again.',
  LOGOUT_SUCCESS: 'Logged out successfully.',
  REGISTER_SUCCESS: 'Registration successful!',
  OTP_SENT: 'OTP sent to your number.',
  OTP_VERIFIED: 'OTP verified successfully!',
  MESSAGE_SENT: 'Message sent',
  MESSAGE_FAILED: 'Failed to send message',
  PROFILE_UPDATED: 'Profile updated successfully!',
  ERROR_GENERIC: 'Something went wrong. Please try again.',
};

export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system',
};

export const MESSAGE_TYPES = {
  TEXT: 'text',
  IMAGE: 'image',
  VIDEO: 'video',
  AUDIO: 'audio',
  DOCUMENT: 'document',
  LOCATION: 'location',
};

export const CALL_TYPES = {
  VOICE: 'voice',
  VIDEO: 'video',
  GROUP: 'group',
};

export const PRIVACY_LEVELS = {
  EVERYONE: 'everyone',
  CONTACTS: 'contacts',
  NOBODY: 'nobody',
};

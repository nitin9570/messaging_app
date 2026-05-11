import { create } from 'zustand';
import { User, Chat, Message } from '@/types';
import { demoChats, demoMessages, demoUser } from '@/data/demo';

interface AuthStore {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  startDemoSession: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,

  setUser: (user) =>
    set({
      user,
      isAuthenticated: !!user,
    }),

  setToken: (token) =>
    set({
      token,
    }),

  startDemoSession: () => {
    localStorage.setItem('token', 'demo-token');
    localStorage.setItem('demoSession', 'true');
    set({
      user: demoUser,
      token: 'demo-token',
      isAuthenticated: true,
    });
  },

  logout: () =>
    set({
      user: null,
      token: null,
      isAuthenticated: false,
    }),
}));

interface ChatStore {
  chats: Chat[];
  selectedChatId: string | null;
  unreadCount: number;
  isLoading: boolean;
  addChat: (chat: Chat) => void;
  removeChat: (chatId: string) => void;
  updateChat: (chat: Chat) => void;
  setChats: (chats: Chat[]) => void;
  selectChat: (chatId: string) => void;
  updateUnreadCount: (chatId: string, count: number) => void;
  seedDemoChats: () => void;
}

export const useChatStore = create<ChatStore>((set) => ({
  chats: [],
  selectedChatId: null,
  unreadCount: 0,
  isLoading: false,

  addChat: (chat) =>
    set((state) => ({
      chats: [chat, ...state.chats],
    })),

  removeChat: (chatId) =>
    set((state) => ({
      chats: state.chats.filter((c) => c._id !== chatId),
    })),

  updateChat: (chat) =>
    set((state) => ({
      chats: state.chats.map((c) => (c._id === chat._id ? chat : c)),
    })),

  setChats: (chats) =>
    set({
      chats,
    }),

  selectChat: (chatId) =>
    set({
      selectedChatId: chatId,
    }),

  updateUnreadCount: (chatId, count) =>
    set((state) => ({
      unreadCount:
        state.unreadCount + (count - (state.chats.find((c) => c._id === chatId)?.unreadCount || 0)),
      chats: state.chats.map((c) => (c._id === chatId ? { ...c, unreadCount: count } : c)),
    })),

  seedDemoChats: () =>
    set({
      chats: demoChats,
      selectedChatId: demoChats[0]?._id || null,
      unreadCount: demoChats.reduce((total, chat) => total + chat.unreadCount, 0),
    }),
}));

interface MessageStore {
  messages: { [key: string]: Message[] };
  typingUsers: string[];
  onlineUsers: string[];
  addMessage: (chatId: string, message: Message) => void;
  setMessages: (chatId: string, messages: Message[]) => void;
  updateMessage: (chatId: string, messageId: string, updates: Partial<Message>) => void;
  deleteMessage: (chatId: string, messageId: string) => void;
  setTypingUsers: (users: string[]) => void;
  setOnlineUsers: (users: string[]) => void;
  seedDemoMessages: () => void;
}

export const useMessageStore = create<MessageStore>((set) => ({
  messages: {},
  typingUsers: [],
  onlineUsers: [],

  addMessage: (chatId, message) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [chatId]: [...(state.messages[chatId] || []), message],
      },
    })),

  setMessages: (chatId, messages) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [chatId]: messages,
      },
    })),

  updateMessage: (chatId, messageId, updates) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [chatId]: state.messages[chatId]?.map((m) =>
          m._id === messageId ? { ...m, ...updates } : m
        ),
      },
    })),

  deleteMessage: (chatId, messageId) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [chatId]: state.messages[chatId]?.filter((m) => m._id !== messageId),
      },
    })),

  setTypingUsers: (users) =>
    set({
      typingUsers: users,
    }),

  setOnlineUsers: (users) =>
    set({
      onlineUsers: users,
    }),

  seedDemoMessages: () =>
    set({
      messages: demoMessages,
      onlineUsers: ['maya', 'sana', 'demo-user'],
    }),
}));

interface UIStore {
  theme: 'light' | 'dark';
  sidebarOpen: boolean;
  toggleTheme: () => void;
  toggleSidebar: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  theme: 'dark',
  sidebarOpen: true,

  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === 'light' ? 'dark' : 'light',
    })),

  toggleSidebar: () =>
    set((state) => ({
      sidebarOpen: !state.sidebarOpen,
    })),
}));

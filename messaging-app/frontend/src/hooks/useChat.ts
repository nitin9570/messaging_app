import { useCallback } from 'react';
import apiClient from '@/services/api';
import { Chat, Message } from '@/types';

const toId = (value: any): string => {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value._id || value.id || String(value);
};

const normalizeMessage = (message: any): Message => ({
  ...message,
  _id: toId(message._id),
  chatId: toId(message.chatId),
  senderId: toId(message.senderId),
  readBy: message.readBy || [],
  reactions: message.reactions || [],
  isDeleted: Boolean(message.isDeleted),
  createdAt: new Date(message.createdAt),
  updatedAt: new Date(message.updatedAt),
});

const normalizeChat = (chat: any, currentUserId?: string): Chat => {
  const participants = (chat.participants || []).map(toId);
  const participantObjects = chat.participants || [];
  const otherUser =
    participantObjects.find((participant: any) => toId(participant) !== currentUserId) ||
    participantObjects[0];
  const lastMessage = chat.lastMessage ? normalizeMessage(chat.lastMessage) : undefined;

  let unreadCount = 0;
  if (typeof chat.unreadCount === 'number') {
    unreadCount = chat.unreadCount;
  } else if (chat.unreadCount && currentUserId) {
    unreadCount = Number(chat.unreadCount[currentUserId] || 0);
  }

  return {
    ...chat,
    _id: toId(chat._id),
    participants,
    name: chat.name || otherUser?.username || 'Conversation',
    lastMessage,
    lastMessageTime: new Date(chat.lastMessageTime || chat.updatedAt || chat.createdAt),
    unreadCount,
    isPinned: Boolean(chat.isPinned),
    isArchived: Boolean(chat.isArchived),
    createdAt: new Date(chat.createdAt),
    updatedAt: new Date(chat.updatedAt),
  };
};

export const useChat = () => {
  const getChats = useCallback(async (currentUserId?: string) => {
    const response = await apiClient.get('/chats');
    return response.data.data.map((chat: any) => normalizeChat(chat, currentUserId));
  }, []);

  const getChatMessages = useCallback(async (chatId: string, page: number = 1) => {
    const response = await apiClient.get(`/chats/${chatId}/messages?page=${page}&limit=50`);
    return response.data.data.map(normalizeMessage);
  }, []);

  const createChat = useCallback(
    async (participantId: string, currentUserId?: string) => {
      const response = await apiClient.post('/chats', { participantId });
      return normalizeChat(response.data.data, currentUserId);
    },
    []
  );

  const createGroupChat = useCallback(
    async (name: string, participantIds: string[], currentUserId?: string) => {
      const response = await apiClient.post('/chats', {
        type: 'group',
        name,
        participantIds,
      });
      return normalizeChat(response.data.data, currentUserId);
    },
    []
  );

  const sendMessage = useCallback(
    async (chatId: string, content: string, messageType: string = 'text') => {
      const response = await apiClient.post('/chats/messages', {
        chatId,
        content,
        messageType,
      });
      return normalizeMessage(response.data.data);
    },
    []
  );

  return {
    getChats,
    getChatMessages,
    createChat,
    createGroupChat,
    sendMessage,
  };
};

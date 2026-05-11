import { useEffect, useState, useCallback } from 'react';
import socketService from '@/services/socket';
import { useMessageStore } from '@/store/useStore';
import { Message } from '@/types';
import { SOCKET_EVENTS } from '@/constants';

export const useSocket = (userId: string | undefined) => {
  const [isConnected, setIsConnected] = useState(false);
  const { addMessage, updateMessage, setOnlineUsers } = useMessageStore();

  useEffect(() => {
    if (!userId) return;

    const socket = socketService.connect(userId);

    socket.on(SOCKET_EVENTS.CONNECT, () => {
      setIsConnected(true);
    });

    socket.on(SOCKET_EVENTS.DISCONNECT, () => {
      setIsConnected(false);
    });

    socket.on(SOCKET_EVENTS.RECEIVE_MESSAGE, (message: Message) => {
      addMessage(message.chatId, message);
    });

    socket.on(SOCKET_EVENTS.MESSAGE_DELIVERED, (data) => {
      updateMessage(data.chatId, data.messageId, { status: 'delivered' });
    });

    socket.on(SOCKET_EVENTS.MESSAGE_READ, (data) => {
      updateMessage(data.chatId, data.messageId, { status: 'read' });
    });

    return () => {
      socket.off(SOCKET_EVENTS.CONNECT);
      socket.off(SOCKET_EVENTS.DISCONNECT);
      socket.off(SOCKET_EVENTS.RECEIVE_MESSAGE);
    };
  }, [userId, addMessage, updateMessage]);

  const sendMessage = useCallback((chatId: string, message: Message) => {
    socketService.emit(SOCKET_EVENTS.SEND_MESSAGE, { chatId, message });
  }, []);

  const joinChat = useCallback((chatId: string) => {
    socketService.emit(SOCKET_EVENTS.JOIN_CHAT, { chatId });
  }, []);

  const leaveChat = useCallback((chatId: string) => {
    socketService.emit(SOCKET_EVENTS.LEAVE_CHAT, { chatId });
  }, []);

  const markAsRead = useCallback((messageId: string, chatId: string) => {
    socketService.emit(SOCKET_EVENTS.MESSAGE_READ, { messageId, chatId });
  }, []);

  const sendTyping = useCallback((chatId: string) => {
    socketService.emit(SOCKET_EVENTS.TYPING, { chatId });
  }, []);

  const stopTyping = useCallback((chatId: string) => {
    socketService.emit(SOCKET_EVENTS.STOP_TYPING, { chatId });
  }, []);

  return {
    isConnected,
    joinChat,
    leaveChat,
    sendMessage,
    markAsRead,
    sendTyping,
    stopTyping,
  };
};

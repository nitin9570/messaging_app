'use client';

import React, { useEffect, useState } from 'react';
import { useAuthStore, useChatStore, useMessageStore } from '@/store/useStore';
import { useChat } from '@/hooks/useChat';
import { useSocket } from '@/hooks/useSocket';
import { motion } from 'framer-motion';

export default function MainLayout() {
  const { user, isAuthenticated } = useAuthStore();
  const { setChats } = useChatStore();
  const { getChats } = useChat();
  const { isConnected } = useSocket(user?._id);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadChats = async () => {
      try {
        if (isAuthenticated && user) {
          const chats = await getChats();
          setChats(chats);
        }
      } catch (error) {
        console.error('Failed to load chats:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadChats();
  }, [isAuthenticated, user, getChats, setChats]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-black">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className={`${!isConnected ? 'opacity-50' : ''}`}>
      {!isConnected && (
        <div className="fixed top-0 left-0 right-0 bg-yellow-500 text-white p-2 text-center text-sm">
          ⚠️ Connection lost. Trying to reconnect...
        </div>
      )}
    </div>
  );
}

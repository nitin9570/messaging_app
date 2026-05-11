'use client';

import React, { useState, useEffect } from 'react';
import { useAuthStore, useChatStore, useMessageStore } from '@/store/useStore';
import { useRouter } from 'next/navigation';
import ChatList from '@/components/chat/ChatList';
import ChatWindow from '@/components/chat/ChatWindow';
import Sidebar from '@/components/layout/Sidebar';
import NewChatModal from '@/components/common/NewChatModal';
import GroupChatModal from '@/components/chat/GroupChatModal';
import CallInterface from '@/components/layout/CallInterface';
import NotificationCenter from '@/components/layout/NotificationCenter';
import StoryCreator from '@/components/story/StoryCreator';
import { demoUser } from '@/data/demo';
import { useAuth } from '@/hooks/useAuth';
import { useChat } from '@/hooks/useChat';
import { Chat } from '@/types';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Home() {
  const router = useRouter();
  const { user, setUser, setToken } = useAuthStore();
  const { chats, addChat, selectChat, seedDemoChats } = useChatStore();
  const { setMessages, seedDemoMessages } = useMessageStore();
  const { loadProfile } = useAuth();
  const { getChats, getChatMessages, createGroupChat } = useChat();
  const [isNewChatOpen, setIsNewChatOpen] = useState(false);
  const [isGroupChatOpen, setIsGroupChatOpen] = useState(false);
  const [isCallOpen, setIsCallOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isStoryCreatorOpen, setIsStoryCreatorOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const bootstrap = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      if (localStorage.getItem('demoSession') === 'true') {
        if (!user) {
          setUser(demoUser);
          setToken(token);
        }

        if (chats.length === 0) {
          seedDemoChats();
          seedDemoMessages();
        }
        return;
      }

      try {
        const profile = user || (await loadProfile());
        const loadedChats = await getChats(profile._id);
        if (cancelled) return;

        useChatStore.getState().setChats(loadedChats);
        if (!useChatStore.getState().selectedChatId && loadedChats[0]) {
          useChatStore.getState().selectChat(loadedChats[0]._id);
        }

        await Promise.all(
          loadedChats.map(async (chat: Chat) => {
            const loadedMessages = await getChatMessages(chat._id);
            if (!cancelled) {
              useMessageStore.getState().setMessages(chat._id, loadedMessages);
            }
          })
        );
      } catch (error) {
        localStorage.clear();
        router.push('/login');
      }
    };

    bootstrap();

    return () => {
      cancelled = true;
    };
  }, [
    chats.length,
    getChatMessages,
    getChats,
    loadProfile,
    router,
    seedDemoChats,
    seedDemoMessages,
    setToken,
    setUser,
    user,
  ]);

  if (!user) {
    return (
      <div className="app-shell flex h-screen items-center justify-center">
        <div className="glass-panel rounded-[8px] px-8 py-7 text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent" />
          <p className="text-sm text-slate-500 dark:text-slate-400">Preparing your workspace...</p>
        </div>
      </div>
    );
  }

  const handleCreateGroup = async (groupName: string, members: string[]) => {
    if (localStorage.getItem('demoSession') !== 'true' && user) {
      const chat = await createGroupChat(groupName, members, user._id);
      addChat(chat);
      setMessages(chat._id, []);
      selectChat(chat._id);
      setIsGroupChatOpen(false);
      return;
    }

    const now = new Date();
    const chatId = `group-${Date.now()}`;
    addChat({
      _id: chatId,
      type: 'group',
      participants: ['demo-user', ...members],
      name: groupName,
      unreadCount: 0,
      isPinned: false,
      isArchived: false,
      lastMessageTime: now,
      createdAt: now,
      updatedAt: now,
    });
    setMessages(chatId, []);
    selectChat(chatId);
    setIsGroupChatOpen(false);
  };

  const handlePublishStory = (content: string, type: 'text' | 'image') => {
    // TODO: Implement API call to create story
    setIsStoryCreatorOpen(false);
  };

  return (
    <div className="app-shell flex h-screen text-slate-950 dark:text-slate-100">
      {/* Toast Container */}
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />

      {/* Sidebar */}
      <Sidebar
        onNewChat={() => setIsNewChatOpen(true)}
        onNewGroup={() => setIsGroupChatOpen(true)}
        onStory={() => setIsStoryCreatorOpen(true)}
        onNotifications={() => setIsNotificationsOpen(true)}
      />

      {/* Main Chat Layout */}
      <div className="flex flex-1">
        {/* Chat List */}
        <ChatList onNewChat={() => setIsNewChatOpen(true)} />

        {/* Chat Window */}
        <ChatWindow onCall={() => setIsCallOpen(true)} />
      </div>

      {/* Modals */}
      <NewChatModal isOpen={isNewChatOpen} onClose={() => setIsNewChatOpen(false)} />
      <GroupChatModal
        isOpen={isGroupChatOpen}
        onClose={() => setIsGroupChatOpen(false)}
        onCreateGroup={handleCreateGroup}
      />
      <CallInterface isOpen={isCallOpen} onClose={() => setIsCallOpen(false)} />
      <NotificationCenter
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
      />
      <StoryCreator
        isOpen={isStoryCreatorOpen}
        onClose={() => setIsStoryCreatorOpen(false)}
        onPublish={handlePublishStory}
      />
    </div>
  );
}

'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useAuthStore, useChatStore, useMessageStore } from '@/store/useStore';
import { useChat } from '@/hooks/useChat';
import { useUser } from '@/hooks/useUser';
import { motion } from 'framer-motion';
import { Search, User, X } from 'lucide-react';

const contacts = [
  { _id: 'maya', username: 'Maya Sharma', email: 'maya@mercury.app', status: 'Online' },
  { _id: 'sana', username: 'Sana Kapoor', email: 'sana@mercury.app', status: 'Design review' },
  { _id: 'ravi', username: 'Ravi Mehta', email: 'ravi@mercury.app', status: 'Available' },
  { _id: 'arjun', username: 'Arjun Rao', email: 'arjun@mercury.app', status: 'In a meeting' },
];

export default function NewChatModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const { chats, addChat, selectChat } = useChatStore();
  const { user } = useAuthStore();
  const { setMessages } = useMessageStore();
  const { createChat } = useChat();
  const { searchUsers } = useUser();
  const [apiUsers, setApiUsers] = useState<typeof contacts>([]);

  const isDemo = typeof window !== 'undefined' && localStorage.getItem('demoSession') === 'true';

  const filteredDemoUsers = useMemo(
    () =>
      contacts.filter((user) => {
        const query = searchQuery.trim().toLowerCase();
        return !query || user.username.toLowerCase().includes(query) || user.email.includes(query);
      }),
    [searchQuery]
  );

  useEffect(() => {
    if (isDemo) return;
    const query = searchQuery.trim();
    if (!query) {
      setApiUsers([]);
      return;
    }

    const timeout = setTimeout(async () => {
      const results = await searchUsers(query);
      setApiUsers(results);
    }, 250);

    return () => clearTimeout(timeout);
  }, [isDemo, searchQuery, searchUsers]);

  const visibleUsers = isDemo ? filteredDemoUsers : apiUsers;

  const handleStartChat = async (userId: string) => {
    const contact = contacts.find((item) => item._id === userId);
    const apiContact = apiUsers.find((item) => item._id === userId);
    const selectedContact = contact || apiContact;
    if (!selectedContact) return;

    const existing = chats.find((chat) => chat.participants.includes(userId) && chat.type === 'private');
    if (existing) {
      selectChat(existing._id);
      onClose();
      return;
    }

    if (!isDemo && user) {
      const chat = await createChat(userId, user._id);
      addChat(chat);
      setMessages(chat._id, []);
      selectChat(chat._id);
      setSearchQuery('');
      onClose();
      return;
    }

    const chatId = `chat-${userId}-${Date.now()}`;
    const now = new Date();
    addChat({
      _id: chatId,
      type: 'private',
      participants: ['demo-user', userId],
      name: selectedContact.username,
      unreadCount: 0,
      isPinned: false,
      isArchived: false,
      lastMessageTime: now,
      createdAt: now,
      updatedAt: now,
    });
    setMessages(chatId, []);
    selectChat(chatId);
    setSearchQuery('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="w-full max-w-md rounded-[8px] border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950"
      >
        <div className="flex items-center justify-between border-b border-slate-200 p-4 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-semibold">Start a chat</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Choose a teammate from the demo directory.</p>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-[8px] text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search people"
              className="h-11 w-full rounded-[8px] border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-800 dark:bg-slate-900"
            />
          </div>

          <div className="mt-4 max-h-80 space-y-1 overflow-y-auto">
            {!isDemo && !searchQuery.trim() && (
              <div className="px-3 py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                Search by username or email to find registered users.
              </div>
            )}
            {visibleUsers.map((person) => (
              <button
                key={person._id}
                onClick={() => handleStartChat(person._id)}
                className="flex w-full items-center gap-3 rounded-[8px] p-3 text-left transition hover:bg-slate-100 dark:hover:bg-slate-900"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  <User className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{person.username}</p>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">{person.email}</p>
                </div>
                <span className="text-xs text-emerald-600">{person.status}</span>
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

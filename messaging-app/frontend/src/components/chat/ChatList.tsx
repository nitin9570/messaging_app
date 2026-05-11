'use client';

import React, { useMemo, useState } from 'react';
import { useChatStore } from '@/store/useStore';
import { motion } from 'framer-motion';
import { Plus, Search, SlidersHorizontal } from 'lucide-react';
import ChatItem from './ChatItem';

interface ChatListProps {
  onNewChat?: () => void;
}

export default function ChatList({ onNewChat }: ChatListProps) {
  const { chats, selectedChatId, selectChat } = useChatStore();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredChats = useMemo(
    () =>
      chats.filter((chat) =>
        chat.name?.toLowerCase().includes(searchQuery.trim().toLowerCase())
      ),
    [chats, searchQuery]
  );

  const pinnedCount = chats.filter((chat) => chat.isPinned).length;
  const unreadCount = chats.reduce((total, chat) => total + chat.unreadCount, 0);

  return (
    <motion.section
      initial={{ x: -24, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="flex w-[360px] shrink-0 flex-col border-r border-slate-200/80 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80"
    >
      <div className="border-b border-slate-200/80 p-4 dark:border-slate-800">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600">
              Inbox
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight">Messages</h2>
          </div>
          <div className="flex gap-2">
            <button
              className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-slate-200 text-slate-500 transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900"
              title="Filters"
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>
            <button
              onClick={onNewChat}
              className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-emerald-600 text-white transition hover:bg-emerald-700"
              title="New chat"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pb-4 text-sm">
          <div className="rounded-[8px] bg-slate-100 p-3 dark:bg-slate-900">
            <p className="text-slate-500 dark:text-slate-400">Unread</p>
            <p className="text-lg font-semibold">{unreadCount}</p>
          </div>
          <div className="rounded-[8px] bg-slate-100 p-3 dark:bg-slate-900">
            <p className="text-slate-500 dark:text-slate-400">Pinned</p>
            <p className="text-lg font-semibold">{pinnedCount}</p>
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conversations"
            className="h-11 w-full rounded-[8px] border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-800 dark:bg-slate-900"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {filteredChats.length === 0 ? (
          <div className="flex h-full items-center justify-center p-6 text-center text-sm text-slate-500 dark:text-slate-400">
            No conversations match your search.
          </div>
        ) : (
          filteredChats.map((chat) => (
            <ChatItem
              key={chat._id}
              chat={chat}
              isActive={chat._id === selectedChatId}
              onClick={() => selectChat(chat._id)}
            />
          ))
        )}
      </div>
    </motion.section>
  );
}

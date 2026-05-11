'use client';

import React from 'react';
import { Chat } from '@/types';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { Pin, Users } from 'lucide-react';

interface ChatItemProps {
  chat: Chat;
  isActive?: boolean;
  onClick: () => void;
}

export default function ChatItem({ chat, isActive = false, onClick }: ChatItemProps) {
  const initials = chat.name
    ?.split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <motion.button
      whileHover={{ y: -1 }}
      onClick={onClick}
      className={`mb-1 flex w-full items-center gap-3 rounded-[8px] p-3 text-left transition ${
        isActive
          ? 'bg-emerald-50 ring-1 ring-emerald-200 dark:bg-emerald-950/40 dark:ring-emerald-900'
          : 'hover:bg-slate-100 dark:hover:bg-slate-900'
      }`}
    >
      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-[8px] bg-gradient-to-br from-emerald-500 to-sky-600 text-sm font-bold text-white">
        {chat.type === 'group' ? <Users className="h-5 w-5" /> : initials || 'U'}
        <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400 dark:border-slate-950" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5">
            <h3 className="truncate text-sm font-semibold">{chat.name || 'Unknown'}</h3>
            {chat.isPinned && <Pin className="h-3.5 w-3.5 shrink-0 text-amber-500" />}
          </div>
          <span className="shrink-0 text-[11px] text-slate-500 dark:text-slate-400">
            {formatDistanceToNow(new Date(chat.lastMessageTime), { addSuffix: false })}
          </span>
        </div>
        <div className="mt-1 flex items-center justify-between gap-2">
          <p className="truncate text-sm text-slate-500 dark:text-slate-400">
            {chat.lastMessage?.content || 'No messages yet'}
          </p>
          {chat.unreadCount > 0 && (
            <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 px-1.5 text-[11px] font-bold text-white">
              {chat.unreadCount > 99 ? '99+' : chat.unreadCount}
            </span>
          )}
        </div>
      </div>
    </motion.button>
  );
}

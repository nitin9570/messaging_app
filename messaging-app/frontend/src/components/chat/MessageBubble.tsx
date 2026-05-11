'use client';

import React from 'react';
import { Message } from '@/types';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { Check, CheckCheck } from 'lucide-react';

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
}

export default function MessageBubble({ message, isOwn }: MessageBubbleProps) {
  const StatusIcon = message.status === 'sent' ? Check : CheckCheck;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`max-w-[78%] rounded-[8px] px-3.5 py-2 shadow-sm md:max-w-[58%] ${
          isOwn
            ? 'bg-emerald-600 text-white'
            : 'border border-slate-200 bg-white text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100'
        }`}
      >
        <p className="whitespace-pre-wrap break-words text-sm leading-6">{message.content}</p>
        <div
          className={`mt-1 flex items-center justify-end gap-1 text-[11px] ${
            isOwn ? 'text-emerald-50/80' : 'text-slate-400'
          }`}
        >
          <span>{format(new Date(message.createdAt), 'h:mm a')}</span>
          {isOwn && (
            <StatusIcon
              className={`h-3.5 w-3.5 ${message.status === 'read' ? 'text-sky-200' : ''}`}
            />
          )}
        </div>
      </div>
    </motion.div>
  );
}

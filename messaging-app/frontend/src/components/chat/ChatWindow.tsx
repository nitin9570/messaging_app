'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useAuthStore, useChatStore, useMessageStore } from '@/store/useStore';
import { useSocket } from '@/hooks/useSocket';
import { useChat } from '@/hooks/useChat';
import { Message } from '@/types';
import { motion } from 'framer-motion';
import { MoreVertical, Paperclip, Phone, Send, ShieldCheck, Smile, Video } from 'lucide-react';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';

interface ChatWindowProps {
  onCall?: () => void;
}

export default function ChatWindow({ onCall }: ChatWindowProps) {
  const { selectedChatId, chats, updateChat } = useChatStore();
  const { messages, addMessage } = useMessageStore();
  const { user } = useAuthStore();
  const { joinChat, leaveChat, sendMessage, sendTyping, stopTyping, isConnected } = useSocket(
    user?._id
  );
  const { sendMessage: sendMessageToApi } = useChat();

  const [messageText, setMessageText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout>();

  const chat = chats.find((c) => c._id === selectedChatId);
  const chatMessages = useMemo(
    () => (selectedChatId ? messages[selectedChatId] || [] : []),
    [messages, selectedChatId]
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  useEffect(() => {
    if (!selectedChatId) return;

    joinChat(selectedChatId);

    return () => {
      leaveChat(selectedChatId);
    };
  }, [joinChat, leaveChat, selectedChatId]);

  const handleTyping = () => {
    if (!selectedChatId) return;

    if (!isTyping) {
      setIsTyping(true);
      sendTyping(selectedChatId);
    }

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
      stopTyping(selectedChatId);
    }, 2500);
  };

  const handleSendMessage = async () => {
    if (!messageText.trim() || !selectedChatId || !user) return;

    const content = messageText.trim();
    const newMessage: Message = {
      _id: crypto.randomUUID?.() || Date.now().toString(),
      chatId: selectedChatId,
      senderId: user._id,
      content,
      messageType: 'text',
      status: isConnected ? 'sent' : 'delivered',
      readBy: [],
      reactions: [],
      isDeleted: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    let finalMessage = newMessage;
    if (localStorage.getItem('demoSession') !== 'true') {
      try {
        finalMessage = await sendMessageToApi(selectedChatId, content);
      } catch (error) {
        finalMessage = { ...newMessage, status: 'sent' };
      }
    }

    addMessage(selectedChatId, finalMessage);
    sendMessage(selectedChatId, finalMessage);
    if (chat) {
      updateChat({
        ...chat,
        lastMessage: finalMessage,
        lastMessageTime: finalMessage.createdAt,
        updatedAt: finalMessage.updatedAt,
      });
    }
    setMessageText('');
    setIsTyping(false);
  };

  if (!selectedChatId || !chat) {
    return (
      <section className="flex flex-1 items-center justify-center p-8">
        <div className="max-w-md text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-[8px] bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-semibold tracking-tight">Select a conversation</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
            Pick a chat from the inbox to view messages, send replies, and test the realtime interface.
          </p>
        </div>
      </section>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex min-w-0 flex-1 flex-col bg-slate-50/80 dark:bg-slate-950/50"
    >
      <header className="flex h-20 items-center justify-between border-b border-slate-200/80 bg-white/90 px-5 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[8px] bg-gradient-to-br from-emerald-500 to-sky-600 font-bold text-white">
            {chat.type === 'group' ? chat.name?.[0]?.toUpperCase() : chat.name?.slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold">{chat.name}</h3>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              {chat.type === 'group' ? `${chat.participants.length} members` : 'Online now'} · {isConnected ? 'Realtime connected' : 'Local demo mode'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={onCall}
            className="flex h-10 w-10 items-center justify-center rounded-[8px] text-slate-500 transition hover:bg-slate-100 hover:text-emerald-600 dark:hover:bg-slate-900"
            title="Voice call"
          >
            <Phone className="h-5 w-5" />
          </button>
          <button
            onClick={onCall}
            className="flex h-10 w-10 items-center justify-center rounded-[8px] text-slate-500 transition hover:bg-slate-100 hover:text-sky-600 dark:hover:bg-slate-900"
            title="Video call"
          >
            <Video className="h-5 w-5" />
          </button>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-[8px] text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-900"
            title="More options"
          >
            <MoreVertical className="h-5 w-5" />
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-5 md:px-8">
        <div className="mx-auto flex max-w-4xl flex-col gap-3">
          {chatMessages.length === 0 ? (
            <div className="py-16 text-center text-sm text-slate-500 dark:text-slate-400">
              No messages yet. Start the conversation below.
            </div>
          ) : (
            chatMessages.map((message) => (
              <MessageBubble
                key={message._id}
                message={message}
                isOwn={message.senderId === user?._id}
              />
            ))
          )}
          <TypingIndicator />
          <div ref={messagesEndRef} />
        </div>
      </div>

      <footer className="border-t border-slate-200/80 bg-white/90 p-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
        <div className="mx-auto flex max-w-4xl items-end gap-2">
          <button className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-900">
            <Paperclip className="h-5 w-5" />
          </button>
          <button className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-900">
            <Smile className="h-5 w-5" />
          </button>

          <textarea
            value={messageText}
            onChange={(e) => {
              setMessageText(e.target.value);
              handleTyping();
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            rows={1}
            placeholder="Write a message"
            className="max-h-32 min-h-11 flex-1 resize-none rounded-[8px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-800 dark:bg-slate-900"
          />

          <button
            onClick={handleSendMessage}
            disabled={!messageText.trim()}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] bg-emerald-600 text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300 dark:disabled:bg-slate-800"
            title="Send"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </footer>
    </motion.section>
  );
}

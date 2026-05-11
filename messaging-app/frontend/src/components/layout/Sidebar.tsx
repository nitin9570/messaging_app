'use client';

import React from 'react';
import { useAuthStore, useUIStore } from '@/store/useStore';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Bell,
  BookOpen,
  LogOut,
  MessageCircle,
  Moon,
  Phone,
  Settings,
  Sun,
  Users,
} from 'lucide-react';

interface SidebarProps {
  onNewChat?: () => void;
  onNewGroup?: () => void;
  onStory?: () => void;
  onNotifications?: () => void;
}

const navItems = [
  { label: 'New chat', icon: MessageCircle, action: 'chat' },
  { label: 'New group', icon: Users, action: 'group' },
  { label: 'Calls', icon: Phone, action: 'calls' },
  { label: 'Stories', icon: BookOpen, action: 'story' },
  { label: 'Notifications', icon: Bell, action: 'notifications' },
];

export default function Sidebar({ onNewChat, onNewGroup, onStory, onNotifications }: SidebarProps) {
  const { user, logout } = useAuthStore();
  const { theme, toggleTheme } = useUIStore();
  const router = useRouter();

  const runAction = (action: string) => {
    if (action === 'chat') onNewChat?.();
    if (action === 'group') onNewGroup?.();
    if (action === 'calls') router.push('/calls');
    if (action === 'story') onStory?.();
    if (action === 'notifications') onNotifications?.();
  };

  const handleLogout = () => {
    logout();
    localStorage.clear();
    router.push('/login');
  };

  return (
    <motion.aside
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="z-20 flex w-[76px] flex-col items-center border-r border-white/10 bg-slate-950 px-3 py-4 text-white"
    >
      <button
        onClick={() => router.push('/')}
        className="flex h-12 w-12 items-center justify-center rounded-[8px] bg-emerald-500 font-bold shadow-lg shadow-emerald-950/30"
        title="Mercury"
      >
        M
      </button>

      <div className="mt-6 flex flex-1 flex-col gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={item.label}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => runAction(item.action)}
              className="group relative flex h-11 w-11 items-center justify-center rounded-[8px] text-slate-400 transition hover:bg-white/10 hover:text-white"
              title={item.label}
            >
              <Icon className="h-5 w-5" />
              <span className="pointer-events-none absolute left-14 rounded-[8px] bg-slate-900 px-3 py-2 text-xs font-medium text-white opacity-0 shadow-xl ring-1 ring-white/10 transition group-hover:opacity-100">
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="flex flex-col items-center gap-2">
        <button
          onClick={toggleTheme}
          className="flex h-11 w-11 items-center justify-center rounded-[8px] text-slate-400 transition hover:bg-white/10 hover:text-white"
          title="Toggle theme"
        >
          {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
        </button>
        <button
          onClick={() => router.push('/settings')}
          className="flex h-11 w-11 items-center justify-center rounded-[8px] text-slate-400 transition hover:bg-white/10 hover:text-white"
          title="Settings"
        >
          <Settings className="h-5 w-5" />
        </button>
        <button
          onClick={handleLogout}
          className="flex h-11 w-11 items-center justify-center rounded-[8px] text-slate-400 transition hover:bg-red-500/15 hover:text-red-300"
          title="Logout"
        >
          <LogOut className="h-5 w-5" />
        </button>

        <div
          className="mt-3 flex h-11 w-11 items-center justify-center rounded-[8px] bg-gradient-to-br from-slate-200 to-slate-400 text-sm font-bold text-slate-950"
          title={user?.username}
        >
          {user?.username?.[0]?.toUpperCase() || 'U'}
        </div>
      </div>
    </motion.aside>
  );
}

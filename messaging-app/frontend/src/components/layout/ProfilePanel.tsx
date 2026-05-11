'use client';

import React, { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/useStore';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { LogOut, Settings, User, Bell, Shield } from 'lucide-react';

export default function ProfilePanel() {
  const { user, logout } = useAuthStore();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    localStorage.clear();
    router.push('/login');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 space-y-4"
    >
      {/* User Info */}
      <div className="flex items-center space-x-4 pb-4 border-b border-gray-200 dark:border-gray-700">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xl font-bold">
          {user?.username?.[0].toUpperCase()}
        </div>
        <div className="flex-1">
          <h3 className="font-bold">{user?.username}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">{user?.email}</p>
        </div>
      </div>

      {/* Status */}
      <div className="space-y-2">
        <label className="block text-sm font-medium">Status</label>
        <input
          type="text"
          defaultValue={user?.status}
          placeholder="What's on your mind?"
          className="w-full px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg border-0 focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      {/* Menu Items */}
      <div className="space-y-2 border-t border-gray-200 dark:border-gray-700 pt-4">
        <button className="w-full flex items-center space-x-3 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition">
          <User className="w-5 h-5" />
          <span>My Profile</span>
        </button>
        <button className="w-full flex items-center space-x-3 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition">
          <Bell className="w-5 h-5" />
          <span>Notifications</span>
        </button>
        <button className="w-full flex items-center space-x-3 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition">
          <Shield className="w-5 h-5" />
          <span>Privacy & Security</span>
        </button>
        <button className="w-full flex items-center space-x-3 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition">
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </button>
      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition font-medium mt-4"
      >
        <LogOut className="w-5 h-5" />
        <span>Logout</span>
      </button>
    </motion.div>
  );
}

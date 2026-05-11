'use client';

import React, { useState } from 'react';
import { useAuthStore } from '@/store/useStore';
import { useUIStore } from '@/store/useStore';
import { motion } from 'framer-motion';
import { ChevronLeft, Bell, Shield, Trash2, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const { theme, toggleTheme } = useUIStore();
  const [activeTab, setActiveTab] = useState('general');

  const handleLogout = () => {
    logout();
    localStorage.clear();
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 flex items-center gap-3">
        <button onClick={() => router.back()} className="p-2 hover:bg-white/20 rounded-lg">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-bold">Settings</h1>
      </div>

      <div className="max-w-2xl mx-auto p-4 space-y-6">
        {/* Account Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <h2 className="text-lg font-bold text-gray-800 dark:text-white">Account</h2>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 space-y-4">
            <div className="flex items-center justify-between p-3 border-b border-gray-200 dark:border-gray-700">
              <div>
                <p className="font-medium">Username</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{user?.username}</p>
              </div>
              <button className="text-blue-500 hover:text-blue-600">Edit</button>
            </div>
            <div className="flex items-center justify-between p-3 border-b border-gray-200 dark:border-gray-700">
              <div>
                <p className="font-medium">Email</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{user?.email}</p>
              </div>
              <button className="text-blue-500 hover:text-blue-600">Edit</button>
            </div>
            <div className="flex items-center justify-between p-3">
              <div>
                <p className="font-medium">Status</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {user?.status || 'No status'}
                </p>
              </div>
              <button className="text-blue-500 hover:text-blue-600">Edit</button>
            </div>
          </div>
        </motion.div>

        {/* Privacy Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-500" />
            <h2 className="text-lg font-bold text-gray-800 dark:text-white">Privacy & Security</h2>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 space-y-3">
            <label className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer rounded">
              <span className="font-medium">Last Seen Visibility</span>
              <select className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded text-sm border-0">
                <option>Everyone</option>
                <option>Contacts Only</option>
                <option>Nobody</option>
              </select>
            </label>
            <label className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer rounded">
              <span className="font-medium">Read Receipts</span>
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-blue-500" />
            </label>
            <label className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer rounded">
              <span className="font-medium">Online Status</span>
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-blue-500" />
            </label>
          </div>
        </motion.div>

        {/* Notifications Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-500" />
            <h2 className="text-lg font-bold text-gray-800 dark:text-white">Notifications</h2>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 space-y-3">
            <label className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer rounded">
              <span className="font-medium">Message Notifications</span>
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-blue-500" />
            </label>
            <label className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer rounded">
              <span className="font-medium">Call Notifications</span>
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-blue-500" />
            </label>
            <label className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer rounded">
              <span className="font-medium">Sound</span>
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-blue-500" />
            </label>
          </div>
        </motion.div>

        {/* Display Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <h2 className="text-lg font-bold text-gray-800 dark:text-white">Display</h2>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between p-3">
              <span className="font-medium">Dark Mode</span>
              <button
                onClick={toggleTheme}
                className={`px-4 py-1 rounded-full transition ${
                  theme === 'dark' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'
                }`}
              >
                {theme === 'dark' ? 'On' : 'Off'}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Danger Zone */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-4"
        >
          <h2 className="text-lg font-bold text-red-600">Danger Zone</h2>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 space-y-3">
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition font-medium">
              <Trash2 className="w-5 h-5" />
              Delete Account
            </button>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition font-medium"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

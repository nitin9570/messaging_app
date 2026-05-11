'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Users, X } from 'lucide-react';

interface GroupSettingsProps {
  isOpen: boolean;
  onClose: () => void;
  groupId: string;
  groupName: string;
}

export default function GroupSettings({ isOpen, onClose, groupId, groupName }: GroupSettingsProps) {
  const [settings, setSettings] = useState({
    description: '',
    allowOnlyAdminsToSend: false,
    allowMembersToAddMembers: true,
    disappearingMessagesTimeout: 0,
  });

  const handleSave = () => {
    // TODO: Implement API call to save settings
    onClose();
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Settings className="w-5 h-5" />
            {groupName} Settings
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-2">Group Description</label>
            <textarea
              value={settings.description}
              onChange={(e) => setSettings({ ...settings, description: e.target.value })}
              placeholder="Add a description for this group..."
              className="w-full px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg border-0 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
              rows={3}
            />
          </div>

          {/* Only Admins Can Send */}
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.allowOnlyAdminsToSend}
              onChange={(e) =>
                setSettings({ ...settings, allowOnlyAdminsToSend: e.target.checked })
              }
              className="w-4 h-4 rounded accent-blue-500"
            />
            <span className="text-sm font-medium">Only admins can send messages</span>
          </label>

          {/* Members Can Add Members */}
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.allowMembersToAddMembers}
              onChange={(e) =>
                setSettings({ ...settings, allowMembersToAddMembers: e.target.checked })
              }
              className="w-4 h-4 rounded accent-blue-500"
            />
            <span className="text-sm font-medium">Members can add other members</span>
          </label>

          {/* Disappearing Messages */}
          <div>
            <label className="block text-sm font-medium mb-2">Disappearing Messages</label>
            <select
              value={settings.disappearingMessagesTimeout}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  disappearingMessagesTimeout: Number(e.target.value),
                })
              }
              className="w-full px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg border-0 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value={0}>Off</option>
              <option value={3600}>1 hour</option>
              <option value={86400}>1 day</option>
              <option value={604800}>1 week</option>
            </select>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            className="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-bold transition"
          >
            Save Settings
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

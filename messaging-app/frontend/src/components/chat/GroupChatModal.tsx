'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Plus, Search, X } from 'lucide-react';
import { useUser } from '@/hooks/useUser';

interface GroupChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateGroup: (groupName: string, members: string[]) => void;
}

const demoUsers = [
  { _id: 'maya', username: 'Maya Sharma', email: 'maya@mercury.app' },
  { _id: 'sana', username: 'Sana Kapoor', email: 'sana@mercury.app' },
  { _id: 'ravi', username: 'Ravi Mehta', email: 'ravi@mercury.app' },
  { _id: 'arjun', username: 'Arjun Rao', email: 'arjun@mercury.app' },
];

export default function GroupChatModal({ isOpen, onClose, onCreateGroup }: GroupChatModalProps) {
  const [groupName, setGroupName] = useState('');
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [apiUsers, setApiUsers] = useState<typeof demoUsers>([]);
  const { searchUsers } = useUser();
  const isDemo = typeof window !== 'undefined' && localStorage.getItem('demoSession') === 'true';

  const filteredDemoUsers = useMemo(
    () =>
      demoUsers.filter((user) => {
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

  const handleToggleMember = (userId: string) => {
    setSelectedMembers((members) =>
      members.includes(userId) ? members.filter((id) => id !== userId) : [...members, userId]
    );
  };

  const handleCreateGroup = () => {
    if (groupName.trim() && selectedMembers.length > 0) {
      onCreateGroup(groupName.trim(), selectedMembers);
      setGroupName('');
      setSelectedMembers([]);
      setSearchQuery('');
    }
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
            <h2 className="text-lg font-semibold">Create group</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Add members and start a shared conversation.
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-[8px] text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-4">
          <div>
            <label className="mb-2 block text-sm font-medium">Group name</label>
            <input
              type="text"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              placeholder="Project launch"
              className="h-11 w-full rounded-[8px] border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-800 dark:bg-slate-900"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Members</label>
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search users"
                className="h-11 w-full rounded-[8px] border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-800 dark:bg-slate-900"
              />
            </div>
          </div>

          <div className="max-h-64 space-y-1 overflow-y-auto">
            {!isDemo && !searchQuery.trim() && (
              <div className="px-3 py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                Search registered users to add them.
              </div>
            )}
            {visibleUsers.map((person) => {
              const selected = selectedMembers.includes(person._id);
              return (
                <button
                  key={person._id}
                  onClick={() => handleToggleMember(person._id)}
                  className="flex w-full items-center gap-3 rounded-[8px] p-3 text-left transition hover:bg-slate-100 dark:hover:bg-slate-900"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-slate-100 text-sm font-bold dark:bg-slate-900">
                    {person.username[0]?.toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{person.username}</p>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">{person.email}</p>
                  </div>
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full ${
                      selected ? 'bg-emerald-600 text-white' : 'border border-slate-300 text-slate-400'
                    }`}
                  >
                    {selected ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            onClick={handleCreateGroup}
            disabled={!groupName.trim() || selectedMembers.length === 0}
            className="h-11 w-full rounded-[8px] bg-emerald-600 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300 dark:disabled:bg-slate-800"
          >
            Create group
          </button>
        </div>
      </motion.div>
    </div>
  );
}

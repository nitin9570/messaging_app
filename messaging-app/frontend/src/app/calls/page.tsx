'use client';

import React, { useEffect, useState } from 'react';
import { useCall } from '@/hooks/useCall';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ChevronLeft, Phone, Video } from 'lucide-react';

interface CallRecord {
  _id: string;
  caller: { username: string; email: string };
  recipient: { username: string; email: string };
  type: 'voice' | 'video';
  duration: number;
  status: 'completed' | 'missed' | 'declined';
  createdAt: Date;
}

export default function CallsPage() {
  const router = useRouter();
  const { getCallHistory, loading } = useCall();
  const [calls, setCalls] = useState<CallRecord[]>([]);

  useEffect(() => {
    loadCallHistory();
  }, []);

  const loadCallHistory = async () => {
    try {
      const history = await getCallHistory();
      setCalls(history);
    } catch (error) {
      console.error('Failed to load call history:', error);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const formatDate = (date: Date | string) => {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 flex items-center gap-3">
        <button onClick={() => router.back()} className="p-2 hover:bg-white/20 rounded-lg">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-bold">Call History</h1>
      </div>

      <div className="max-w-2xl mx-auto p-4">
        {loading ? (
          <div className="flex justify-center p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent" />
          </div>
        ) : calls.length === 0 ? (
          <div className="text-center p-8 text-gray-500 dark:text-gray-400">
            <Phone className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No call history yet</p>
          </div>
        ) : (
          <div className="space-y-2">
            {calls.map((call) => (
              <motion.div
                key={call._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-800 rounded-lg p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition"
              >
                <div className="flex items-center space-x-4 flex-1">
                  <div
                    className={`p-3 rounded-full ${
                      call.type === 'voice'
                        ? 'bg-blue-100 dark:bg-blue-900/30'
                        : 'bg-green-100 dark:bg-green-900/30'
                    }`}
                  >
                    {call.type === 'voice' ? (
                      <Phone
                        className={`w-5 h-5 ${call.type === 'voice' ? 'text-blue-600 dark:text-blue-400' : 'text-green-600 dark:text-green-400'}`}
                      />
                    ) : (
                      <Video className="w-5 h-5 text-green-600 dark:text-green-400" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-medium">{call.caller.username}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {formatDate(call.createdAt)} • {formatDuration(call.duration)}
                    </p>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition text-blue-600 dark:text-blue-400">
                    <Phone className="w-5 h-5" />
                  </button>
                  <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition text-green-600 dark:text-green-400">
                    <Video className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

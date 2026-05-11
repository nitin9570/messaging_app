'use client';

import React, { useEffect, useState } from 'react';
import { useCall } from '@/hooks/useCall';
import { motion } from 'framer-motion';
import { Phone, Video, XCircle } from 'lucide-react';

export default function CallInterface({
  isOpen,
  onClose,
  recipientId,
}: {
  isOpen: boolean;
  onClose: () => void;
  recipientId?: string;
}) {
  const { initiateCall, endCall, loading } = useCall();
  const [callType, setCallType] = useState<'voice' | 'video'>('voice');
  const [callActive, setCallActive] = useState(false);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (callActive) {
      interval = setInterval(() => setDuration((d) => d + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [callActive]);

  const handleStartCall = async () => {
    if (!recipientId) return;
    try {
      await initiateCall(recipientId, callType);
      setCallActive(true);
    } catch (error) {
      console.error('Failed to start call:', error);
    }
  };

  const handleEndCall = async () => {
    try {
      setCallActive(false);
      setDuration(0);
      onClose();
    } catch (error) {
      console.error('Failed to end call:', error);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <div className="bg-gradient-to-b from-gray-900 to-black rounded-2xl w-96 p-8 text-center text-white">
        <div className="mb-8">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-3xl font-bold mx-auto mb-4">
            👤
          </div>
          <h3 className="text-2xl font-bold">Recipient Name</h3>
          {callActive && (
            <p className="text-gray-400 text-lg mt-2 font-mono">{formatDuration(duration)}</p>
          )}
        </div>

        {!callActive ? (
          <>
            {/* Call Type Selection */}
            <div className="flex gap-4 mb-8">
              <button
                onClick={() => setCallType('voice')}
                className={`flex-1 py-2 rounded-lg transition flex items-center justify-center gap-2 ${
                  callType === 'voice'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                <Phone className="w-5 h-5" />
                Voice
              </button>
              <button
                onClick={() => setCallType('video')}
                className={`flex-1 py-2 rounded-lg transition flex items-center justify-center gap-2 ${
                  callType === 'video'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                <Video className="w-5 h-5" />
                Video
              </button>
            </div>

            {/* Start Call Button */}
            <button
              onClick={handleStartCall}
              disabled={loading}
              className="w-full py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold transition flex items-center justify-center gap-2 mb-4"
            >
              <Phone className="w-5 h-5" />
              {loading ? 'Starting...' : 'Start Call'}
            </button>
          </>
        ) : (
          /* During Call Controls */
          <div className="space-y-4">
            <button className="w-full py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-bold transition flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" />
              Mute
            </button>
            <button className="w-full py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-bold transition flex items-center justify-center gap-2">
              <Video className="w-5 h-5" />
              Camera
            </button>
          </div>
        )}

        {/* End/Close Button */}
        <button
          onClick={handleEndCall}
          className="w-full py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-bold transition flex items-center justify-center gap-2 mt-4"
        >
          <XCircle className="w-5 h-5" />
          {callActive ? 'End Call' : 'Cancel'}
        </button>
      </div>
    </motion.div>
  );
}

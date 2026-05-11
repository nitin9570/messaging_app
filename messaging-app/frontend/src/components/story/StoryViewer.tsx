'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { X, Send } from 'lucide-react';

interface Story {
  _id: string;
  userId: {
    _id: string;
    username: string;
  };
  type: 'text' | 'image' | 'video';
  content: string;
  mediaUrl?: string;
  viewedBy: Array<{ userId: string; viewedAt: Date }>;
  createdAt: Date;
  expiresAt: Date;
}

export default function StoryViewer({
  isOpen,
  onClose,
  stories = [],
}: {
  isOpen: boolean;
  onClose: () => void;
  stories?: Story[];
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isOpen) return;

    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          if (currentIndex < stories.length - 1) {
            setCurrentIndex((c) => c + 1);
            return 0;
          } else {
            onClose();
            return 100;
          }
        }
        return p + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isOpen, currentIndex, stories.length, onClose]);

  if (!isOpen || stories.length === 0) return null;

  const currentStory = stories[currentIndex];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-50 flex items-center justify-center"
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 p-2 hover:bg-white/20 rounded-full transition"
      >
        <X className="w-6 h-6 text-white" />
      </button>

      {/* Progress Bars */}
      <div className="absolute top-4 left-4 right-4 flex gap-1 z-10">
        {stories.map((_, i) => (
          <div key={i} className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-white transition-all"
              style={{
                width: i === currentIndex ? `${progress}%` : i < currentIndex ? '100%' : '0%',
              }}
            />
          </div>
        ))}
      </div>

      {/* Story Content */}
      <div className="w-full max-w-md aspect-[9/16] bg-gradient-to-br from-gray-900 to-black rounded-2xl overflow-hidden relative">
        {currentStory.type === 'text' ? (
          <div className="w-full h-full flex items-center justify-center p-8 text-center">
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <p className="text-4xl font-bold text-white mb-4">{currentStory.content}</p>
              <p className="text-gray-400">by {currentStory.userId.username}</p>
            </motion.div>
          </div>
        ) : (
          <img src={currentStory.mediaUrl} alt="Story" className="w-full h-full object-cover" />
        )}

        {/* Footer Info */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white">
          <p className="font-semibold">{currentStory.userId.username}</p>
          <p className="text-sm text-gray-300">Viewed by {currentStory.viewedBy.length}</p>
        </div>
      </div>

      {/* Navigation */}
      <button
        onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 hover:bg-white/20 rounded-full transition text-white"
      >
        ←
      </button>
      <button
        onClick={() => setCurrentIndex(Math.min(stories.length - 1, currentIndex + 1))}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-white/20 rounded-full transition text-white"
      >
        →
      </button>
    </motion.div>
  );
}

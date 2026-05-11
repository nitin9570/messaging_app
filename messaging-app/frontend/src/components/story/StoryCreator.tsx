'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, X } from 'lucide-react';

export default function StoryCreator({
  isOpen,
  onClose,
  onPublish,
}: {
  isOpen: boolean;
  onClose: () => void;
  onPublish: (content: string, type: 'text' | 'image') => void;
}) {
  const [storyType, setStoryType] = useState<'text' | 'image'>('text');
  const [content, setContent] = useState('');
  const [bgColor, setBgColor] = useState('#6366f1');

  const colors = ['#6366f1', '#ec4899', '#f97316', '#10b981', '#3b82f6', '#8b5cf6'];

  const handlePublish = () => {
    if (content.trim()) {
      onPublish(content, storyType);
      setContent('');
      setStoryType('text');
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold">Create Story</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Story Type */}
          <div className="flex gap-2">
            <button
              onClick={() => setStoryType('text')}
              className={`flex-1 py-2 rounded-lg transition font-medium ${
                storyType === 'text'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
              }`}
            >
              Text
            </button>
            <button
              onClick={() => setStoryType('image')}
              className={`flex-1 py-2 rounded-lg transition font-medium ${
                storyType === 'image'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
              }`}
            >
              Image
            </button>
          </div>

          {/* Preview */}
          {storyType === 'text' ? (
            <>
              {/* Text Preview */}
              <div
                className="w-full aspect-[9/16] rounded-lg flex items-center justify-center p-4 text-center text-white text-3xl font-bold"
                style={{ backgroundColor: bgColor }}
              >
                {content || 'Your text here'}
              </div>

              {/* Color Picker */}
              <div className="flex gap-2">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setBgColor(color)}
                    className="w-8 h-8 rounded-full border-2 transition"
                    style={{
                      backgroundColor: color,
                      borderColor: bgColor === color ? 'white' : 'transparent',
                      boxShadow: bgColor === color ? '0 0 0 2px black' : 'none',
                    }}
                  />
                ))}
              </div>

              {/* Text Input */}
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your story..."
                className="w-full px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg border-0 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                rows={4}
              />
            </>
          ) : (
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
              <Plus className="w-8 h-8 mx-auto mb-2 text-gray-400" />
              <p className="text-gray-600 dark:text-gray-400">Upload an image</p>
              <input type="file" accept="image/*" className="hidden" />
            </div>
          )}

          {/* Publish Button */}
          <button
            onClick={handlePublish}
            disabled={!content.trim()}
            className="w-full py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white rounded-lg font-bold transition"
          >
            Publish Story
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

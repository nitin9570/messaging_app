'use client';

import React, { useState } from 'react';
import EmojiPicker, { Theme } from 'emoji-picker-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smile } from 'lucide-react';

interface EmojiPickerComponentProps {
  onEmojiSelect: (emoji: string) => void;
}

export default function EmojiPickerComponent({ onEmojiSelect }: EmojiPickerComponentProps) {
  const [showPicker, setShowPicker] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setShowPicker(!showPicker)}
        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition"
      >
        <Smile className="w-5 h-5 text-gray-600 dark:text-gray-400" />
      </button>

      <AnimatePresence>
        {showPicker && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute bottom-12 right-0 z-50"
          >
            <EmojiPicker
              onEmojiClick={(event) => {
                onEmojiSelect(event.emoji);
                setShowPicker(false);
              }}
              theme={Theme.DARK}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

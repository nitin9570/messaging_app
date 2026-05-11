'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function TypingIndicator() {
  return (
    <motion.div className="flex items-center space-x-2">
      <div
        className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"
        style={{ animationDelay: '0s' }}
      />
      <div
        className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"
        style={{ animationDelay: '0.1s' }}
      />
      <div
        className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"
        style={{ animationDelay: '0.2s' }}
      />
    </motion.div>
  );
}

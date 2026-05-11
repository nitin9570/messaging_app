'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function LoadingSkeletons() {
  return (
    <div className="space-y-3 p-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex items-center space-x-3 p-3 bg-gray-100 dark:bg-gray-700 rounded-lg"
        >
          <div className="w-12 h-12 rounded-full bg-gray-300 dark:bg-gray-600" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-24" />
            <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-32" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

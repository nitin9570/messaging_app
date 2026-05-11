'use client';

import React from 'react';
import { useUIStore } from '@/store/useStore';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { theme } = useUIStore();

  useEffect(() => {
    // Check authentication on mount
    const token = localStorage.getItem('token');
    if (!token && !['/login', '/register', '/auth'].includes(window.location.pathname)) {
      router.push('/login');
    }
  }, [router]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <html lang="en">
      <head>
        <title>Messaging App - Real-time Chat</title>
        <meta name="description" content="Modern messaging application with real-time chat" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-[var(--background)] text-[var(--text)]">
        <div className="w-full h-screen overflow-hidden">{children}</div>
      </body>
    </html>
  );
}

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowRight, Lock, Mail, MessageSquare } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, startDemoSession } = useAuth();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = await login(email, password);
      if (result.success) {
        router.push('/');
      } else {
        setError('Account not found or password is wrong. Create an account first, then sign in.');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = () => {
    startDemoSession();
    router.push('/');
  };

  return (
    <div className="app-shell grid min-h-screen place-items-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid w-full max-w-5xl overflow-hidden rounded-[8px] border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950 md:grid-cols-[1.05fr_0.95fr]"
      >
        <div className="hidden bg-slate-950 p-10 text-white md:flex md:flex-col md:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-emerald-500">
              <MessageSquare className="h-6 w-6" />
            </div>
            <div>
              <p className="text-lg font-semibold">Mercury</p>
              <p className="text-sm text-slate-400">Realtime messaging suite</p>
            </div>
          </div>

          <div>
            <h1 className="max-w-sm text-4xl font-semibold leading-tight">
              A calmer workspace for fast conversations.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-6 text-slate-300">
              Chat, calls, stories, notifications, and team presence in a focused interface built for daily work.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-sm">
            {['Live status', 'Secure auth', 'Responsive UI'].map((item) => (
              <div key={item} className="rounded-[8px] border border-white/10 bg-white/5 p-3">
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 sm:p-10">
          <div className="mb-8 md:hidden">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[8px] bg-emerald-500 text-white">
              <MessageSquare className="h-6 w-6" />
            </div>
            <p className="text-xl font-semibold">Mercury</p>
          </div>

          <h2 className="text-3xl font-semibold tracking-tight">Welcome back</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Sign in with your account, or create one first to talk with friends.
          </p>

          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 rounded-[8px] border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleLogin} className="mt-8 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11 w-full rounded-[8px] border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-800 dark:bg-slate-900"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-11 w-full rounded-[8px] border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-800 dark:bg-slate-900"
                  placeholder="Your password"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-[8px] bg-emerald-600 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
              {!isLoading && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>

          <button
            onClick={handleDemoLogin}
            className="mt-3 h-11 w-full rounded-[8px] border border-slate-200 bg-white text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            Preview demo workspace
          </button>

          <div className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
            Don&apos;t have an account?{' '}
            <Link href="/register" className="font-semibold text-emerald-600 hover:text-emerald-700">
              Create one
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

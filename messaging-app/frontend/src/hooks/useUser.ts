'use client';

import { useState, useCallback } from 'react';
import api from '@/services/api';

export const useUser = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchUsers = useCallback(async (query: string) => {
    if (!query.trim()) return [];

    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/users/search', { params: { query } });
      return response.data.data;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to search users');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const blockUser = useCallback(async (userId: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.post(`/users/${userId}/block`);
      return response.data.data;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to block user');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const unblockUser = useCallback(async (userId: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.post(`/users/${userId}/unblock`);
      return response.data.data;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to unblock user');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProfile = useCallback(
    async (profileData: {
      username?: string;
      bio?: string;
      profilePicture?: string;
      status?: string;
    }) => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.put('/users/profile', profileData);
        return response.data.data;
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to update profile');
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const updatePrivacySettings = useCallback(
    async (settings: {
      lastSeenVisibility?: string;
      profilePhotoVisibility?: string;
      statusVisibility?: string;
      readReceipts?: boolean;
    }) => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.put('/users/privacy', settings);
        return response.data.data;
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to update privacy settings');
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return {
    searchUsers,
    blockUser,
    unblockUser,
    updateProfile,
    updatePrivacySettings,
    loading,
    error,
  };
};

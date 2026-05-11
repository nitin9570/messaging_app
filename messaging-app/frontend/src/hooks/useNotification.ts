'use client';

import { useState, useCallback } from 'react';
import api from '@/services/api';

export const useNotification = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getNotifications = useCallback(async (page = 1, limit = 20) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/notifications', {
        params: { page, limit },
      });
      return response.data.data;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch notifications');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const markAsRead = useCallback(async (notificationId: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.put(`/notifications/${notificationId}/read`);
      return response.data.data;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to mark notification as read');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const markAllAsRead = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.put('/notifications/mark-all-read');
      return response.data.data;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to mark all notifications as read');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteNotification = useCallback(async (notificationId: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.delete(`/notifications/${notificationId}`);
      return response.data.data;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to delete notification');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    getNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    loading,
    error,
  };
};

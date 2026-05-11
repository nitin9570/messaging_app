'use client';

import { useState, useCallback } from 'react';
import api from '@/services/api';

export const useCall = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const initiateCall = useCallback(async (recipientId: string, callType: 'voice' | 'video') => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.post('/calls', {
        recipientId,
        type: callType,
      });
      return response.data.data;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to initiate call');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const endCall = useCallback(async (callId: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.put(`/calls/${callId}/end`);
      return response.data.data;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to end call');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getCallHistory = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/calls/history');
      return response.data.data;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch call history');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { initiateCall, endCall, getCallHistory, loading, error };
};

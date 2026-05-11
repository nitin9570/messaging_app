import { useCallback } from 'react';
import { useAuthStore } from '@/store/useStore';
import apiClient from '@/services/api';

export const useAuth = () => {
  const { user, setUser, setToken, startDemoSession, logout } = useAuthStore();

  const register = useCallback(
    async (email: string, password: string, username: string) => {
      try {
        const response = await apiClient.post('/auth/register', {
          email,
          password,
          username,
        });
        const { user, token, refreshToken } = response.data.data;
        setUser(user);
        setToken(token);
        localStorage.setItem('token', token);
        localStorage.setItem('refreshToken', refreshToken);
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.removeItem('demoSession');
        return { success: true };
      } catch (error) {
        return { success: false, error };
      }
    },
    [setUser, setToken]
  );

  const login = useCallback(
    async (email: string, password: string) => {
      try {
        const response = await apiClient.post('/auth/login', {
          email,
          password,
        });
        const { user, token, refreshToken } = response.data.data;
        setUser(user);
        setToken(token);
        localStorage.setItem('token', token);
        localStorage.setItem('refreshToken', refreshToken);
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.removeItem('demoSession');
        return { success: true };
      } catch (error) {
        return { success: false, error };
      }
    },
    [setUser, setToken]
  );

  const loadProfile = useCallback(async () => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
      setToken(token);
    }

    const response = await apiClient.get('/auth/profile');
    const profile = response.data.data;
    setUser(profile);
    localStorage.setItem('user', JSON.stringify(profile));
    return profile;
  }, [setToken, setUser]);

  const logoutUser = useCallback(() => {
    logout();
    localStorage.clear();
  }, [logout]);

  return { user, register, login, loadProfile, startDemoSession, logout: logoutUser };
};

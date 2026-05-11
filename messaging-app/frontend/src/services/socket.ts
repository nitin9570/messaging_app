import { io, Socket } from 'socket.io-client';
import { SOCKET_EVENTS } from '@/constants';

const getSocketUrl = () => {
  const configuredUrl = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001';

  if (typeof window === 'undefined') {
    return configuredUrl;
  }

  const currentHost = window.location.hostname;
  const configuredHost = new URL(configuredUrl).hostname;

  if (
    configuredHost === 'localhost' &&
    currentHost !== 'localhost' &&
    currentHost !== '127.0.0.1'
  ) {
    return `${window.location.protocol}//${currentHost}:3001`;
  }

  return configuredUrl;
};

class SocketService {
  private socket: Socket | null = null;

  connect(userId: string): Socket {
    if (this.socket?.connected) {
      return this.socket;
    }

    this.socket = io(getSocketUrl(), {
      auth: {
        userId,
        token: localStorage.getItem('token'),
      },
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
      transports: ['websocket', 'polling'],
    });

    this.socket.on('connect', () => {
      console.log('Socket connected');
    });

    this.socket.on('disconnect', () => {
      console.log('Socket disconnected');
    });

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  on(event: string, callback: (...args: any[]) => void) {
    if (this.socket) {
      this.socket.on(event, callback);
    }
  }

  emit(event: string, data: any) {
    if (this.socket) {
      this.socket.emit(event, data);
    }
  }

  off(event: string, callback?: (...args: any[]) => void) {
    if (this.socket) {
      this.socket.off(event, callback);
    }
  }

  getSocket(): Socket | null {
    return this.socket;
  }

  isConnected(): boolean {
    return this.socket?.connected ?? false;
  }
}

export default new SocketService();

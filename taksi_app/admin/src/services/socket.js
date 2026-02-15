import io from 'socket.io-client';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:3001';

let socket = null;

export const socketService = {
  connect: (token) => {
    if (socket) return socket;
    
    socket = io(SOCKET_URL, {
      auth: {
        token,
      },
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
    });

    socket.on('connect', () => {
      console.log('[v0] Socket connected');
    });

    socket.on('connect_error', (error) => {
      console.error('[v0] Socket connection error:', error);
    });

    socket.on('disconnect', () => {
      console.log('[v0] Socket disconnected');
    });

    return socket;
  },

  disconnect: () => {
    if (socket) {
      socket.disconnect();
      socket = null;
    }
  },

  getSocket: () => socket,

  // Admin namespace events
  on: (event, callback) => {
    if (socket) {
      socket.on(event, callback);
    }
  },

  off: (event, callback) => {
    if (socket) {
      socket.off(event, callback);
    }
  },

  emit: (event, data) => {
    if (socket) {
      socket.emit(event, data);
    }
  },

  // Specific admin events
  subscribeToDriverUpdates: (callback) => {
    socketService.on('driver:update', callback);
  },

  subscribeToRideUpdates: (callback) => {
    socketService.on('ride:update', callback);
  },

  subscribeToStatsUpdates: (callback) => {
    socketService.on('stats:update', callback);
  },

  subscribeToDriverLocation: (driverId, callback) => {
    socketService.on(`driver:location:${driverId}`, callback);
  },
};

export default socketService;

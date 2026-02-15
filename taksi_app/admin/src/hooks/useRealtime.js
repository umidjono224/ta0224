import { useEffect, useState, useCallback } from 'react';
import socketService from '../services/socket';

/**
 * Hook for subscribing to real-time socket events
 * @param {string} event - Event name to listen to
 * @param {function} callback - Callback function when event is received
 * @param {array} dependencies - Dependency array for useEffect
 */
export const useSocketEvent = (event, callback, dependencies = []) => {
  useEffect(() => {
    if (!event) return;

    socketService.on(event, callback);

    return () => {
      socketService.off(event, callback);
    };
  }, [event, callback, ...dependencies]);
};

/**
 * Hook for driver updates
 */
export const useDriverUpdates = (callback) => {
  return useSocketEvent('driver:update', callback);
};

/**
 * Hook for ride updates
 */
export const useRideUpdates = (callback) => {
  return useSocketEvent('ride:update', callback);
};

/**
 * Hook for stats updates
 */
export const useStatsUpdates = (callback) => {
  return useSocketEvent('stats:update', callback);
};

/**
 * Hook to track specific driver location
 */
export const useDriverLocation = (driverId, callback) => {
  return useSocketEvent(`driver:location:${driverId}`, callback, [driverId]);
};

/**
 * Hook for polling API with optional socket updates
 */
export const useLiveData = (fetchFunction, interval = 30000) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchFunction();
      setData(result);
    } catch (err) {
      setError(err);
      console.error('[v0] Fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, [fetchFunction]);

  useEffect(() => {
    fetchData();
    const timer = setInterval(fetchData, interval);
    return () => clearInterval(timer);
  }, [fetchData, interval]);

  return { data, loading, error, refetch: fetchData };
};

export default {
  useSocketEvent,
  useDriverUpdates,
  useRideUpdates,
  useStatsUpdates,
  useDriverLocation,
  useLiveData,
};

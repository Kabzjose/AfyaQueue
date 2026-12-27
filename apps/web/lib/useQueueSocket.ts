'use client';

import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { API_URL, getToken } from './api';

export function useQueueSocket(
  facilityId: string | null | undefined,
  onRefresh: () => void,
): { connected: boolean } {
  const [connected, setConnected] = useState(false);
  const onRefreshRef = useRef(onRefresh);

  useEffect(() => {
    onRefreshRef.current = onRefresh;
  }, [onRefresh]);

  useEffect(() => {
    const token = getToken();
    if (!token || !facilityId) {
      return;
    }

    let hadDisconnect = false;
    const socket = io(API_URL, {
      auth: { token, facilityId },
    });

    socket.on('connect', () => {
      setConnected(true);
      if (hadDisconnect) {
        onRefreshRef.current();
      }
      hadDisconnect = false;
    });

    socket.on('disconnect', () => {
      setConnected(false);
      hadDisconnect = true;
    });

    socket.on('queue:updated', () => {
      onRefreshRef.current();
    });

    return () => {
      socket.disconnect();
      setConnected(false);
    };
  }, [facilityId]);

  return { connected: Boolean(facilityId) && connected };
}

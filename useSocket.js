import { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from '../context/AuthContext';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

/**
 * Connects to the Socket.IO server (authenticated with the current JWT) and
 * wires up the given event handlers. Automatically cleans up on unmount or
 * when the token changes. Handlers object shape: { 'task:created': fn, ... }
 */
const useSocket = (handlers) => {
  const { token } = useAuth();
  const handlersRef = useRef(handlers);
  handlersRef.current = handlers;

  useEffect(() => {
    if (!token) return undefined;

    const socket = io(SOCKET_URL, { auth: { token }, transports: ['websocket', 'polling'] });

    Object.keys(handlersRef.current || {}).forEach((event) => {
      socket.on(event, (payload) => handlersRef.current[event]?.(payload));
    });

    return () => {
      socket.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);
};

export default useSocket;

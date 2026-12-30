"use client";

import { createContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { io, type Socket } from "socket.io-client";

/**
 * Socket connection used only by the shared keyboard counter.
 * It connects when NEXT_PUBLIC_WS_URL is set; otherwise the socket stays null
 * and the counter shows as unavailable. No socket server ships with the site.
 * Live cursors, online users, chat and the multiplayer game were removed.
 */
export type User = {
  id: string;
  socketId: string;
  name: string;
  avatar: string;
  color: string;
  isOnline: boolean;
  location: string;
  flag: string;
  lastSeen: string;
  createdAt: string;
  isAdmin?: boolean;
};

type SocketContextType = {
  socket: Socket | null;
  users: User[];
};

export const SocketContext = createContext<SocketContextType>({ socket: null, users: [] });

export default function SocketContextProvider({ children }: { children: ReactNode }) {
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_WS_URL;
    if (!url) return;
    const next = io(url, { transports: ["websocket", "polling"] });
    setSocket(next);
    return () => {
      next.disconnect();
      setSocket(null);
    };
  }, []);

  const value = useMemo<SocketContextType>(() => ({ socket, users: [] }), [socket]);

  return <SocketContext.Provider value={value}>{children}</SocketContext.Provider>;
}

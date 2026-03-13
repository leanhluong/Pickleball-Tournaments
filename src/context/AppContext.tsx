import React, { createContext, useContext, useState, useCallback } from "react";
import { CURRENT_USER_ID, mockUsers, mockNotifications } from "@/data/mockData";

interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl: string | null;
  skillLevel: number;
}

interface AppContextType {
  isAuthenticated: boolean;
  currentUser: User | null;
  login: (email: string, password: string) => boolean;
  loginSocial: (provider: string) => void;
  register: (email: string, password: string, name: string) => boolean;
  logout: () => void;
  notifications: typeof mockNotifications;
  unreadNotifCount: number;
  markNotifRead: (id: string) => void;
  markAllNotifsRead: () => void;
  totalUnreadMessages: number;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [notifications, setNotifications] = useState(mockNotifications);

  const login = useCallback((email: string, _password: string): boolean => {
    // Find mock user or default to first
    const user = mockUsers.find((u) => u.email === email) || mockUsers[0];
    setCurrentUser({
      id: user.id,
      email: user.email,
      name: user.name,
      avatarUrl: user.avatarUrl,
      skillLevel: user.skillLevel,
    });
    setIsAuthenticated(true);
    return true;
  }, []);

  const loginSocial = useCallback((provider: string) => {
    const user = mockUsers[0];
    setCurrentUser({
      id: user.id,
      email: user.email,
      name: user.name,
      avatarUrl: user.avatarUrl,
      skillLevel: user.skillLevel,
    });
    setIsAuthenticated(true);
  }, []);

  const register = useCallback((email: string, _password: string, name: string): boolean => {
    setCurrentUser({
      id: CURRENT_USER_ID,
      email,
      name,
      avatarUrl: null,
      skillLevel: 3.0,
    });
    setIsAuthenticated(true);
    return true;
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setCurrentUser(null);
  }, []);

  const markNotifRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  }, []);

  const markAllNotifsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  }, []);

  const unreadNotifCount = notifications.filter((n) => !n.isRead).length;
  const totalUnreadMessages = 9; // mock

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        currentUser,
        login,
        loginSocial,
        register,
        logout,
        notifications,
        unreadNotifCount,
        markNotifRead,
        markAllNotifsRead,
        totalUnreadMessages,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

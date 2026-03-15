// store/AuthContext.jsx
// Single source of truth for auth state across all pages.
// Wrap <App> with <AuthProvider> so every page shares the same user state.

import React, { createContext, useContext, useState, useCallback } from "react";
import { authStore } from "./authStore";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => authStore.get());

  const signup = useCallback((userData) => {
    authStore.save(userData);         // saves to localStorage + sets session
    setCurrentUser(userData);         // updates global state
  }, []);

  const login = useCallback((email, password) => {
    const result = authStore.login(email, password); // validates from localStorage
    if (result.success) {
      setCurrentUser(result.user);    // updates global state for ALL pages
    }
    return result;
  }, []);

  const logout = useCallback(() => {
    authStore.clear();                // removes session flag only
    setCurrentUser(null);             // clears global state
  }, []);

  const updateAvatar = useCallback((base64) => {
    const updated = { ...authStore.getUser(), avatar: base64 };
    authStore.update(updated);
    setCurrentUser(updated);          // updates profile pic without reload
  }, []);

  return (
    <AuthContext.Provider value={{ currentUser, signup, login, logout, updateAvatar }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook — all pages use this
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

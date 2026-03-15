// hooks/useAuth.js
import { useState, useCallback } from "react";
import { authStore } from "../store/authStore";

export function useAuth() {
  const [currentUser, setCurrentUser] = useState(() => authStore.get());

  const signup = useCallback((userData) => {
    authStore.save(userData);
    setCurrentUser(userData);
  }, []);

  const login = useCallback((email, password) => {
    const result = authStore.login(email, password);
    if (result.success) setCurrentUser(result.user);
    return result;
  }, []);

  const logout = useCallback(() => {
    authStore.clear();
    setCurrentUser(null);
  }, []);

  return { currentUser, signup, login, logout };
}

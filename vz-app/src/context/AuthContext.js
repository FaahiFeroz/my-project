// src/context/AuthContext.js
import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

/**
 * AuthProvider:
 * - Exposes { user, setUser, loginWithToken, logout, loading }
 * - Stores token in localStorage under 'authToken' by default.
 * - On mount, tries to fetch /api/auth/me (adjust if your endpoint differs).
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const tokenKey = 'authToken';

  const getToken = () => localStorage.getItem(tokenKey);

  const fetchMe = async () => {
    const token = getToken();
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const res = await fetch('/api/auth/me', {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      if (res.ok) {
        const payload = await res.json();
        // backend might return { user: {...} } or the user object directly
        setUser(payload.user ?? payload);
      } else {
        // token invalid or expired — clear and treat as logged out
        localStorage.removeItem(tokenKey);
        setUser(null);
      }
    } catch (err) {
      console.error('fetchMe error', err);
      localStorage.removeItem(tokenKey);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Save token and re-fetch user
  const loginWithToken = (token) => {
    if (!token) return;
    localStorage.setItem(tokenKey, token);
    fetchMe();
  };

  // Logout: call backend (optional) and clear local state
  const logout = async () => {
    const token = getToken();
    try {
      // optional: if your backend has a logout endpoint
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });
    } catch (err) {
      // ignore network errors for logout
    }
    localStorage.removeItem(tokenKey);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loginWithToken, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

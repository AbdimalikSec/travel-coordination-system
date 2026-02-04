import React, { createContext, useContext, useEffect, useState } from "react";
import { endpoints } from "../api/endpoints";
import { createApi } from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  async function loadMe(tk) {
    try {
      const api = createApi(tk);
      const res = await api.get(endpoints.auth.me);
      setUser(res.data.user);
    } catch (e) {
      setUser(null);
      setToken("");
      localStorage.removeItem("token");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) loadMe(token);
    else setLoading(false);
    // eslint-disable-next-line
  }, []);

  function loginWithToken(tk) {
    setToken(tk);
    localStorage.setItem("token", tk);
    setLoading(true);
    loadMe(tk);
  }

  function logout() {
    setToken("");
    setUser(null);
    localStorage.removeItem("token");
  }

  return (
    <AuthContext.Provider value={{ token, user, loading, loginWithToken, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

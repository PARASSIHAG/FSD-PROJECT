import { createContext, useContext, useEffect, useState } from "react";
import {
  fetchCurrentUser,
  loginUser as loginApi,
  registerUser as registerApi,
} from "../api/auth.js";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("campus_token");
    if (!token) {
      setLoading(false);
      return;
    }

    fetchCurrentUser()
      .then((data) => setUser(data.user || data))
      .catch(() => {
        localStorage.removeItem("campus_token");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const persistSession = (data) => {
    if (data.token) {
      localStorage.setItem("campus_token", data.token);
    }
    setUser(data.user || data);
    return data;
  };

  const login = async (credentials) => {
    const data = await loginApi(credentials);
    return persistSession(data);
  };

  const register = async (payload) => {
    const data = await registerApi(payload);
    return persistSession(data);
  };

  const logout = () => {
    localStorage.removeItem("campus_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
};

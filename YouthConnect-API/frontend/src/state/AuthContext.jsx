import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getCurrentUser, loginUser, registerUser } from "../api/client.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("yc_token"));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(token));

  useEffect(() => {
    let active = true;

    async function loadUser() {
      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const profile = await getCurrentUser();
        if (active) {
          setUser(profile);
        }
      } catch {
        localStorage.removeItem("yc_token");
        if (active) {
          setToken(null);
          setUser(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadUser();
    return () => {
      active = false;
    };
  }, [token]);

  async function login(username, password) {
    const result = await loginUser(username, password);
    localStorage.setItem("yc_token", result.access_token);
    setToken(result.access_token);
    const profile = await getCurrentUser();
    setUser(profile);
    return profile;
  }

  async function register(payload) {
    await registerUser(payload);
    return login(payload.username, payload.password);
  }

  function logout() {
    localStorage.removeItem("yc_token");
    setToken(null);
    setUser(null);
  }

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      isAuthenticated: Boolean(token && user),
      canPostJobs: user?.role === "employer" || user?.role === "admin",
      login,
      register,
      logout
    }),
    [token, user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

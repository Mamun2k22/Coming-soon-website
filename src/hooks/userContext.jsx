// src/hooks/userContext.jsx
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  // localStorage → initial user
  const [user, setUser] = useState(() => {
    if (typeof window === "undefined") return null;
    const raw = localStorage.getItem("user");
    try {
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  // 🔹 hydrate/refresh status
  const [loading, setLoading] = useState(true);

  const updateUser = useCallback((userData) => {
    setUser(userData || null);
    if (userData) localStorage.setItem("user", JSON.stringify(userData));
    else localStorage.removeItem("user");
  }, []);

  const clearUser = useCallback(() => {
    localStorage.removeItem("user");
    setUser(null);
  }, []);

  // 🔹 server থেকে প্রোফাইল এনে Context hydrate করি
  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const res = await fetch(
        `${import.meta.env.VITE_APP_SERVER_URL}api/users/profile`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.ok) {
        const data = await res.json();
        updateUser(data?.user || null);
      }
    } catch (e) {
      console.error("refreshUser failed:", e);
    } finally {
      setLoading(false);
    }
  }, [updateUser]);

  // 🔹 mount হলে একবার hydrate
  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  // 🔹 multi-tab sync (optional sweetener)
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === "user") {
        setUser(e.newValue ? JSON.parse(e.newValue) : null);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const value = useMemo(
    () => ({ user, loading, updateUser, clearUser, refreshUser }),
    [user, loading, updateUser, clearUser, refreshUser]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => useContext(UserContext);

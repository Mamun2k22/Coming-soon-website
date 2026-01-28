import axios from "axios";

const BASE = import.meta.env.VITE_APP_SERVER_URL || "http://localhost:5000";

export const api = axios.create({
  baseURL: `${BASE.replace(/\/$/, "")}/api`,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // ✅ তোমার token key যেটা
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

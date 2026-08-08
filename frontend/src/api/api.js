// api/api.js
// Central axios instance so we don't repeat the base URL / headers everywhere.

import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Automatically attach the admin JWT (if present) to every request.
// Harmless for public endpoints since the backend only checks it where needed.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("adminToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

import axios from "axios";

// In production (Docker), nginx proxies /api to the backend.
// In development, Vite proxy or direct URL is used.
const API_BASE = import.meta.env.VITE_API_URL || "/api";

const api = axios.create({
  baseURL: API_BASE,
});

// Task API calls
export const getTasks = () => api.get("/tasks");
export const getTask = (id) => api.get(`/tasks/${id}`);
export const createTask = (data) => api.post("/tasks", data);
export const updateTask = (id, data) => api.put(`/tasks/${id}`, data);
export const deleteTask = (id) => api.delete(`/tasks/${id}`);

// Weather API call
export const fetchWeather = (city) => api.post(`/weather?city=${encodeURIComponent(city)}`);

export default api;

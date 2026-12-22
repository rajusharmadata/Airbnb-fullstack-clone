import axios from "axios";

// Set VITE_API_URL in Client/.env when the API is deployed somewhere else.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});
export default api;

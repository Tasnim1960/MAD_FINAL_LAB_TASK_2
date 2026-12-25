// services/api.ts
import axios from "axios";

// Phone with Expo Go: use your computer's local IP address.
// Web browser on the same machine: "http://localhost:3000" also works.
const BASE_URL = "http://192.168.0.148:3000";

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 8000, // fail after 8 seconds
  headers: {
    "Content-Type": "application/json",
  },
});

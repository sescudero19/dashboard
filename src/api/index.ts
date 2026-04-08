import axios, { type AxiosInstance } from "axios";

const api: AxiosInstance = axios.create({
  baseURL: "http://localhost:5174/",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;

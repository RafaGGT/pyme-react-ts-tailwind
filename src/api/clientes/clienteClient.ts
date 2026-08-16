import axios from "axios";

const clienteClient = axios.create({
  baseURL: import.meta.env.VITE_CUSTOMER_API_URL,
});

clienteClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default clienteClient;
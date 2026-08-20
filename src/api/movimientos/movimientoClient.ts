import axios from "axios";
import type { DatosJWTToken } from "../../types/auth";

const movimientoClient = axios.create({
  baseURL: import.meta.env.VITE_INVENTORY_API_URL,
});

movimientoClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

let refreshEnCurso: Promise<string> | null = null;

async function renovarToken(): Promise<string> {
  const refreshToken = localStorage.getItem("refreshToken");
  if (!refreshToken) {
    throw new Error("No hay refresh token disponible");
  }

  const { data } = await axios.post<DatosJWTToken>(
    `${import.meta.env.VITE_AUTH_API_URL}/auth/actualizar-token`,
    refreshToken,
    { headers: { "Content-Type": "text/plain" } }
  );

  localStorage.setItem("accessToken", data.token);
  localStorage.setItem("refreshToken", data.refreshToken);
  return data.token;
}

movimientoClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;

    if (status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        if (!refreshEnCurso) {
          refreshEnCurso = renovarToken().finally(() => {
            refreshEnCurso = null;
          });
        }
        const nuevoAccessToken = await refreshEnCurso;

        originalRequest.headers.Authorization = `Bearer ${nuevoAccessToken}`;
        return movimientoClient(originalRequest);
      } catch (refreshError) {
        localStorage.clear();
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default movimientoClient;
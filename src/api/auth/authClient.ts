import axios from "axios";
import type { DatosJWTToken } from "../../types/auth";

const authClient = axios.create({
  baseURL: import.meta.env.VITE_AUTH_API_URL,
});

authClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Evita que varios 401 simultáneos disparen varios refresh en paralelo --
// solo el primero llama al backend, los demás esperan la misma promesa.
let refreshEnCurso: Promise<string> | null = null;

async function renovarToken(): Promise<string> {
  const refreshToken = localStorage.getItem("refreshToken");
  if (!refreshToken) {
    throw new Error("No hay refresh token disponible");
  }

  // IMPORTANTE: se manda el token TAL CUAL, sin JSON.stringify --
  // el backend lo recibe como String crudo, no como JSON.
  const { data } = await axios.post<DatosJWTToken>(
    `${import.meta.env.VITE_AUTH_API_URL}/auth/actualizar-token`,
    refreshToken,
    { headers: { "Content-Type": "text/plain" } }
  );

  localStorage.setItem("accessToken", data.token);
  localStorage.setItem("refreshToken", data.refreshToken);
  return data.token;
}

authClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;

    // Un 401 en /auth (login) significa credenciales incorrectas, NO sesión
    // expirada -- nunca intentar renovar token acá, solo dejar que el
    // componente de login muestre el mensaje de error tal cual.
    const esLoginRequest = originalRequest.url === "/auth";

    if (status === 401 && !originalRequest._retry && !esLoginRequest) {
      originalRequest._retry = true;

      try {
        if (!refreshEnCurso) {
          refreshEnCurso = renovarToken().finally(() => {
            refreshEnCurso = null;
          });
        }
        const nuevoAccessToken = await refreshEnCurso;

        originalRequest.headers.Authorization = `Bearer ${nuevoAccessToken}`;
        return authClient(originalRequest);
      } catch (refreshError) {
        localStorage.clear();
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Helper para extraer un mensaje de error legible en cualquier componente
// que use authClient -- tu backend devuelve el error como texto plano
// (ResponseEntity<String>), no como JSON, así que error.response.data
// ya ES el mensaje.
export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (typeof error.response?.data === "string" && error.response.data) {
      return error.response.data;
    }
    if (error.code === "ECONNABORTED") {
      return "La solicitud tardó demasiado. Intenta de nuevo.";
    }
    if (!error.response) {
      return "No se pudo conectar con el servidor.";
    }
  }
  return "Ocurrió un error inesperado.";
}

export default authClient;
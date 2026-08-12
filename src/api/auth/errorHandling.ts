import axios from "axios";

export type LoginErrorType =
  | "invalid_credentials"
  | "account_disabled"
  | "rate_limited"
  | "validation"
  | "network"
  | "server"
  | "unknown";

export interface AppError {
  type: LoginErrorType;
  message: string;
}

export function parseLoginError(error: unknown): AppError {
  if (!axios.isAxiosError(error)) {
    return { type: "unknown", message: "Ocurrió un error inesperado." };
  }

  if (!error.response) {
    return { type: "network", message: "No se pudo conectar con el servidor." };
  }

  const { status, data } = error.response;

  const message =
    typeof data === "string" && data
      ? data
      : data && typeof data === "object" && "error" in data
      ? (data as { error: string }).error
      : "Ocurrió un error inesperado.";

  switch (status) {
    case 400:
      return { type: "validation", message };
    case 401:
      return { type: "invalid_credentials", message };
    case 403:
      // DisabledException y AuthorizationDeniedException devuelven ambos 403 --
      // el status no los distingue, pero el mensaje de texto sí lo hace.
      return { type: "account_disabled", message };
    case 429:
      return { type: "rate_limited", message };
    default:
      return status >= 500
        ? { type: "server", message }
        : { type: "unknown", message };
  }
}
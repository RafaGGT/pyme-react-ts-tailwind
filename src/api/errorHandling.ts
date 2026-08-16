import axios from "axios";

export type ApiErrorType =
  | "bad_request"
  | "unauthorized"
  | "forbidden"
  | "conflict"
  | "rate_limited"
  | "network"
  | "server"
  | "unknown";

export interface ApiError {
  type: ApiErrorType;
  message: string;
}

export function parseApiError(error: unknown): ApiError {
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
      return { type: "bad_request", message };
    case 401:
      return { type: "unauthorized", message };
    case 403:
      return { type: "forbidden", message };
    case 409:
      return { type: "conflict", message };
    case 429:
      return { type: "rate_limited", message };
    default:
      return status >= 500
        ? { type: "server", message }
        : { type: "unknown", message };
  }
}
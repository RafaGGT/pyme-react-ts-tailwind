import { useAuth } from "../context/AuthContext";
import type { Role } from "../types/auth";

export function useHasRole(...rolesPermitidos: Role[]): boolean {
  const { usuario } = useAuth();
  if (!usuario) return false;
  return rolesPermitidos.includes(usuario.role);
}
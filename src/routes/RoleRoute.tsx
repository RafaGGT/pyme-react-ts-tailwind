import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import type { Role } from "../types/auth";

interface RoleRouteProps {
  rolesPermitidos: Role[];
}

export default function RoleRoute({ rolesPermitidos }: RoleRouteProps) {
  const { usuario } = useAuth();

  if (!usuario || !rolesPermitidos.includes(usuario.role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
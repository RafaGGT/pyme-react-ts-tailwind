import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PrivateRoute() {
  // Obtén el estado de autenticación desde el contexto
  const { isAuthenticated, isLoading } = useAuth();
  // Mientras se verifica la autenticación, puedes mostrar un mensaje de carga o un spinner
  if (isLoading) {
    return <p>Cargando...</p>;
  }
  // Si el usuario está autenticado, renderiza los componentes hijos (Outlet), de lo contrario redirige a la página de login
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}
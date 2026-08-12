import { useAuth } from "../context/AuthContext";

export default function DashboardPage() {
  const { usuario, logout } = useAuth();

  return (
    <div>
      <h1>Bienvenido, {usuario?.nombre}</h1>
      <p>Rol: {usuario?.role}</p>
      <button onClick={logout}>Cerrar sesión</button>
    </div>
  );
}
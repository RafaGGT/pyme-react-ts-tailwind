import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import PrivateRoute from "./PrivateRoute";
import RoleRoute from "./RoleRoute";
import DashboardPage from "../pages/DashboardPage";
import NuevoClientePage from "../pages/NuevoClientePage";
import ClientesPage from "../pages/ClientesPage";
import ClienteDetallePage from "../pages/ClienteDetallePage";
import PerfilPage from "../pages/PerfilPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/registro" element={<RegisterPage />} />

      <Route element={<PrivateRoute />}>
        <Route path="/" element={<DashboardPage />} />
        {/* Aquí después agregas /inventario, /ventas, etc. */}
        <Route path="/clientes" element={<ClientesPage />} />
        <Route path="/clientes/:id" element={<ClienteDetallePage />} />
        <Route path="/perfil" element={<PerfilPage />} /><Route path="/perfil" element={<PerfilPage />} />
        <Route element={<RoleRoute rolesPermitidos={["ADMIN", "VENDEDOR"]} />}>
          <Route path="/clientes/nuevo" element={<NuevoClientePage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
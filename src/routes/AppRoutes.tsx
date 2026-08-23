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
import CategoriasPage from "../pages/CategoriasPage";
import ProductosPage from "../pages/ProductosPage";
import NuevoProductoPage from "../pages/NuevoProductoPage";
import ProductoDetallePage from "../pages/ProductoDetallePage";
import EmpleadosPage from "../pages/EmpleadosPage";
import NuevoEmpleadoPage from "../pages/NuevoEmpleadoPage";
import EmpleadoDetallePage from "../pages/EmpleadoDetallePage";
import VentasPage from "../pages/VentasPage";
import NuevaVentaPage from "../pages/NuevaVentaPage";
import VentaDetallePage from "../pages/VentaDetallePage";
import FacturaDetallePage from "../pages/FacturaDetallePage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/registro" element={<RegisterPage />} />

    { /* Rutas privadas protegidas por autenticación */ }

      <Route element={<PrivateRoute />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/ventas" element={<VentasPage />} />
        <Route path="/ventas/:id" element={<VentaDetallePage />} />

        <Route path="/perfil" element={<PerfilPage />} />

        <Route path="/clientes" element={<ClientesPage />} />
        <Route path="/clientes/:id" element={<ClienteDetallePage />} />

        <Route path="/categorias" element={<CategoriasPage />} />
        <Route path="/productos" element={<ProductosPage />} />
        <Route path="/productos/:id" element={<ProductoDetallePage />} />

        <Route path="/empleados" element={<EmpleadosPage />} />
        <Route path="/empleados/:id" element={<EmpleadoDetallePage />} />

        <Route path="/facturas/:id" element={<FacturaDetallePage />} />

      { /* Rutas protegidas por roles */ }

        <Route element={<RoleRoute rolesPermitidos={["ADMIN", "VENDEDOR"]} />}>
          <Route path="/clientes/nuevo" element={<NuevoClientePage />} />
        </Route>
        <Route element={<RoleRoute rolesPermitidos={["ADMIN", "VENDEDOR"]} />}>
        <Route path="/ventas/nueva" element={<NuevaVentaPage />} />
      </Route>
        <Route element={<RoleRoute rolesPermitidos={["ADMIN", "BODEGUERO"]} />}>
          <Route path="/productos/nuevo" element={<NuevoProductoPage />} />
        </Route>

        <Route element={<RoleRoute rolesPermitidos={["ADMIN"]} />}>
          <Route path="/empleados/nuevo" element={<NuevoEmpleadoPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
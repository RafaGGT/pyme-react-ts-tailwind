import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-lvh w-full bg-gray-50">
      <Navbar />

      <main className="w-full px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          <div
            onClick={() => navigate("/clientes")}
            className="bg-white rounded-lg shadow p-5 border border-gray-100 hover:shadow-md transition-shadow cursor-pointer"
          >
            <h3 className="font-semibold text-gray-800">Clientes</h3>
            <p className="text-sm text-gray-500 mt-1">Ver y registrar clientes</p>
          </div>
          <div onClick={() => navigate("/productos")} className="bg-white rounded-lg shadow p-5 border border-gray-100 hover:shadow-md transition-shadow cursor-pointer">
            <h3 className="font-semibold text-gray-800">Inventario</h3>
            <p className="text-sm text-gray-500 mt-1">Ver productos y stock</p>
          </div>
          <div onClick={() => navigate("/empleados")} className="bg-white rounded-lg shadow p-5 border border-gray-100 hover:shadow-md transition-shadow cursor-pointer">
            <h3 className="font-semibold text-gray-800">Empleados</h3>
            <p className="text-sm text-gray-500 mt-1">Ver empleados y asistencia</p>
          </div>
         <div onClick={() => navigate("/ventas")} className="bg-white rounded-lg shadow p-5 border border-gray-100 hover:shadow-md transition-shadow cursor-pointer">
            <h3 className="font-semibold text-gray-800">Ventas</h3>
            <p className="text-sm text-gray-500 mt-1">Registrar y consultar ventas</p>
          </div>
        </div>
      </main>
    </div>
  );
}
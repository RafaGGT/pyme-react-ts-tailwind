import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { empleadoService } from "../api/empleados/empleadoService";
import type { DetallesEmpleadoDTO } from "../types/empleado";
import { parseApiError, type ApiError } from "../api/errorHandling";
import { useHasRole } from "../hooks/useHasRole";

export default function EmpleadosPage() {
  const navigate = useNavigate();
  const puedeCrear = useHasRole("ADMIN");
  const [empleados, setEmpleados] = useState<DetallesEmpleadoDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ApiError | null>(null);

  useEffect(() => {
    empleadoService
      .listar()
      .then(setEmpleados)
      .catch((err) => setError(parseApiError(err)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-lvh w-full bg-gray-50">
      <Navbar />
      <main className="w-full px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-gray-800">Empleados</h1>
          {puedeCrear && (
            <button
              onClick={() => navigate("/empleados/nuevo")}
              className="text-sm bg-cyan-700 hover:bg-cyan-900 text-white font-semibold py-2 px-4 rounded transition-colors"
            >
              + Nuevo empleado
            </button>
          )}
        </div>

        {loading && <p className="text-gray-500">Cargando empleados...</p>}
        {error && <p className="text-red-600">{error.message}</p>}

        {!loading && !error && (
          <div className="bg-white rounded-lg shadow border border-gray-100 overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3">Nombre</th>
                  <th className="px-4 py-3">Cargo</th>
                  <th className="px-4 py-3">Departamento</th>
                  <th className="px-4 py-3">Contratado</th>
                  <th className="px-4 py-3">Estado</th>
                </tr>
              </thead>
              <tbody>
                {empleados.map((e) => (
                  <tr
                    key={e.id}
                    onClick={() => navigate(`/empleados/${e.id}`)}
                    className="border-t border-gray-100 hover:bg-gray-50 cursor-pointer"
                  >
                    <td className="px-4 py-3 font-medium text-gray-800">{e.nombre} {e.apellido}</td>
                    <td className="px-4 py-3">{e.cargo}</td>
                    <td className="px-4 py-3">{e.departamento}</td>
                    <td className="px-4 py-3">{e.fechaContratacion}</td>
                    <td className="px-4 py-3">
                      <span className={e.activo ? "text-green-700" : "text-gray-400"}>
                        {e.activo ? "Activo" : "Inactivo"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
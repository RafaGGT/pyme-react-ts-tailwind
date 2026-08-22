import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ventaService } from "../api/ventas/ventaService";
import Navbar from "../components/Navbar";
import type { DetallesVentaDTO } from "../types/venta";
import { parseApiError, type ApiError } from "../api/errorHandling";
import { useHasRole } from "../hooks/useHasRole";

const ESTADO_ESTILOS: Record<string, string> = {
  PENDIENTE: "bg-yellow-100 text-yellow-800",
  COMPLETADA: "bg-green-100 text-green-800",
  ANULADA: "bg-red-100 text-red-800",
};

export default function VentasPage() {
  const navigate = useNavigate();
  const puedeCrear = useHasRole("ADMIN", "VENDEDOR");

  const [ventas, setVentas] = useState<DetallesVentaDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ApiError | null>(null);

  useEffect(() => {
    ventaService
      .listar()
      .then(setVentas)
      .catch((err) => setError(parseApiError(err)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-lvh w-full bg-gray-50">
      <Navbar />

      <main className="w-full px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-gray-800">Ventas</h1>
          {puedeCrear && (
            <button
              onClick={() => navigate("/ventas/nueva")}
              className="text-sm bg-cyan-700 hover:bg-cyan-900 text-white font-semibold py-2 px-4 rounded transition-colors"
            >
              + Nueva venta
            </button>
          )}
        </div>

        {loading && <p className="text-gray-500">Cargando ventas...</p>}
        {error && <p className="text-red-600">{error.message}</p>}

        {!loading && !error && ventas.length === 0 && (
          <p className="text-gray-500">Aún no hay ventas registradas.</p>
        )}

        {!loading && !error && ventas.length > 0 && (
          <div className="bg-white rounded-lg shadow border border-gray-100 overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Fecha</th>
                  <th className="px-4 py-3">Vendedor</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Estado</th>
                </tr>
              </thead>
              <tbody>
                {ventas.map((v) => (
                  <tr
                    key={v.id}
                    onClick={() => navigate(`/ventas/${v.id}`)}
                    className="border-t border-gray-100 hover:bg-gray-50 cursor-pointer"
                  >
                    <td className="px-4 py-3 font-medium text-gray-800">#{v.id}</td>
                    <td className="px-4 py-3">{new Date(v.fecha).toLocaleString()}</td>
                    <td className="px-4 py-3">{v.usuario}</td>
                    <td className="px-4 py-3">${v.total.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-semibold uppercase px-2 py-1 rounded ${ESTADO_ESTILOS[v.estado]}`}>
                        {v.estado}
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
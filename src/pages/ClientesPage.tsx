import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { clienteService } from "../api/clientes/clienteService";
import Navbar from "../components/Navbar";
import type { DetallesClienteDTO } from "../types/cliente";
import { parseApiError, type ApiError } from "../api/errorHandling";
import { useHasRole } from "../hooks/useHasRole";

export default function ClientesPage() {
  const navigate = useNavigate();
  const puedeCrear = useHasRole("ADMIN", "VENDEDOR");
  const puedeDesactivar = useHasRole("ADMIN");

  const [clientes, setClientes] = useState<DetallesClienteDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ApiError | null>(null);
  const [desactivandoId, setDesactivandoId] = useState<number | null>(null);
  const [deactivateError, setDeactivateError] = useState<string | null>(null);

  useEffect(() => {
    clienteService
      .listar()
      .then(setClientes)
      .catch((err) => setError(parseApiError(err)))
      .finally(() => setLoading(false));
  }, []);

  async function handleDesactivar(id: number, nombre: string) {
    const confirmado = window.confirm(`¿Desactivar a "${nombre}"? Podrás reactivarlo más adelante si lo necesitas.`);
    if (!confirmado) return;

    setDesactivandoId(id);
    setDeactivateError(null);
    try {
      await clienteService.desactivar(id);
      setClientes((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      setDeactivateError(parseApiError(err).message);
    } finally {
      setDesactivandoId(null);
    }
  }

  return (
    <div className="min-h-lvh w-full bg-gray-50">
      <Navbar />

      <main className="w-full px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-gray-800">Clientes</h1>
          {puedeCrear && (
            <button
              onClick={() => navigate("/clientes/nuevo")}
              className="text-sm bg-cyan-700 hover:bg-cyan-900 text-white font-semibold py-2 px-4 rounded transition-colors"
            >
              + Nuevo cliente
            </button>
          )}
        </div>

        {deactivateError && (
          <p className="text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2 mb-4">
            {deactivateError}
          </p>
        )}

        {loading && <p className="text-gray-500">Cargando clientes...</p>}
        {error && <p className="text-red-600">{error.message}</p>}

        {!loading && !error && clientes.length === 0 && (
          <p className="text-gray-500">Aún no hay clientes registrados.</p>
        )}

        {!loading && !error && clientes.length > 0 && (
          <div className="bg-white rounded-lg shadow border border-gray-100 overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3">Nombre</th>
                  <th className="px-4 py-3">Tipo</th>
                  <th className="px-4 py-3">Documento</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Teléfono</th>
                  {puedeDesactivar && <th className="px-4 py-3"></th>}
                </tr>
              </thead>
              <tbody>
                {clientes.map((c) => (
                  <tr
                    key={c.id}
                    onClick={() => navigate(`/clientes/${c.id}`)}
                    className="border-t border-gray-100 hover:bg-gray-50 cursor-pointer"
                  >
                    <td className="px-4 py-3 font-medium text-gray-800">
                      {c.nombreParaMostrar}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-semibold uppercase text-cyan-700 bg-cyan-100 px-2 py-1 rounded">
                        {c.tipo}
                      </span>
                    </td>
                    <td className="px-4 py-3">{c.documentoIdentidad}</td>
                    <td className="px-4 py-3">{c.email}</td>
                    <td className="px-4 py-3">{c.telefono}</td>
                    {puedeDesactivar && (
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDesactivar(c.id, c.nombreParaMostrar);
                          }}
                          disabled={desactivandoId === c.id}
                          className="text-xs bg-red-500 hover:bg-red-700 text-white font-semibold py-1.5 px-3 rounded transition-colors disabled:opacity-50"
                        >
                          {desactivandoId === c.id ? "Desactivando..." : "Desactivar"}
                        </button>
                      </td>
                    )}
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
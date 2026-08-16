import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { clienteService } from "../api/clientes/clienteService";
import Navbar from "../components/Navbar";
import ClienteDetalle from "../components/ClienteDetalle";
import type { DetallesClienteDTO } from "../types/cliente";
import { parseApiError, type ApiError } from "../api/errorHandling";

export default function ClienteDetallePage() {
  const { id } = useParams<{ id: string }>();

  const [cliente, setCliente] = useState<DetallesClienteDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ApiError | null>(null);

  useEffect(() => {
    if (!id) return;

    clienteService
      .obtener(Number(id))
      .then(setCliente)
      .catch((err) => setError(parseApiError(err)))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="min-h-lvh w-full bg-gray-50">
      <Navbar />

     
        <Link to="/clientes" className="text-sm text-cyan-700 hover:underline w-full px-6 py-8 max-w-2xl mt-8">
          ← Volver a clientes
        </Link>
        <main className="w-full px-6 py-8 max-w-2xl mx-auto">
        {loading && <p className="text-gray-500 mt-4">Cargando cliente...</p>}

        {error && (
          <p className="text-red-600 bg-red-100 border border-red-500 rounded p-2 mt-4">
            {error.message}
          </p>
        )}

        {!loading && !error && cliente && <ClienteDetalle cliente={cliente} />}
      </main>
    </div>
  );
}
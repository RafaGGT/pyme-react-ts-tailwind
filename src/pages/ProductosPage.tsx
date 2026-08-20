import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { productoService } from "../api/productos/productoService";
import type { DetallesProductoDTO } from "../types/producto";
import { parseApiError, type ApiError } from "../api/errorHandling";
import { useHasRole } from "../hooks/useHasRole";

export default function ProductosPage() {
  const navigate = useNavigate();
  const puedeCrear = useHasRole("ADMIN", "BODEGUERO");
  const [productos, setProductos] = useState<DetallesProductoDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ApiError | null>(null);

  useEffect(() => {
    productoService
      .listar()
      .then(setProductos)
      .catch((err) => setError(parseApiError(err)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-lvh w-full bg-gray-50">
      <Navbar />
      <main className="w-full px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-gray-800">Productos</h1>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/categorias")}
              className="text-sm bg-white border border-cyan-700 text-cyan-700 hover:bg-cyan-50 font-semibold py-2 px-4 rounded transition-colors"
            >
              + Nueva categoría
            </button>
            {puedeCrear && (
              <button
                onClick={() => navigate("/productos/nuevo")}
                className="text-sm bg-cyan-700 hover:bg-cyan-900 text-white font-semibold py-2 px-4 rounded transition-colors"
              >
                + Nuevo producto
              </button>
            )}
          </div>
        </div>

        {loading && <p className="text-gray-500">Cargando productos...</p>}
        {error && <p className="text-red-600">{error.message}</p>}

        {!loading && !error && (
          <div className="bg-white rounded-lg shadow border border-gray-100 overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3">Nombre</th>
                  <th className="px-4 py-3">SKU</th>
                  <th className="px-4 py-3">Categoría</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3">Precio venta</th>
                </tr>
              </thead>
              <tbody>
                {productos.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => navigate(`/productos/${p.id}`)}
                    className="border-t border-gray-100 hover:bg-gray-50 cursor-pointer"
                  >
                    <td className="px-4 py-3 font-medium text-gray-800">{p.nombre}</td>
                    <td className="px-4 py-3 text-gray-500">{p.sku}</td>
                    <td className="px-4 py-3">{p.categoriaNombre}</td>
                    <td className="px-4 py-3">
                      <span className={p.stockActual <= p.stockMinimo ? "text-red-600 font-semibold" : "text-gray-800"}>
                        {p.stockActual}
                      </span>
                      <span className="text-gray-400"> / min {p.stockMinimo}</span>
                    </td>
                    <td className="px-4 py-3">${p.precioVenta.toFixed(2)}</td>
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
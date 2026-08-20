import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { productoService } from "../api/productos/productoService";
import { movimientoService } from "../api/movimientos/movimientoService";
import type { DetallesProductoDTO } from "../types/producto";
import type { DetallesMovimientoDTO, TipoMovimiento } from "../types/movimiento";
import { parseApiError } from "../api/errorHandling";
import { useHasRole } from "../hooks/useHasRole";

export default function ProductoDetallePage() {
  const { id } = useParams<{ id: string }>();
  const puedeRegistrarMovimiento = useHasRole("ADMIN", "BODEGUERO", "VENDEDOR");

  const [producto, setProducto] = useState<DetallesProductoDTO | null>(null);
  const [historial, setHistorial] = useState<DetallesMovimientoDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [tipo, setTipo] = useState<TipoMovimiento>("ENTRADA");
  const [cantidad, setCantidad] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [movError, setMovError] = useState<string | null>(null);

  function cargarTodo() {
    if (!id) return;
    Promise.all([
      productoService.obtener(Number(id)),
      movimientoService.historialDeProducto(Number(id)),
    ])
      .then(([p, h]) => {
        setProducto(p);
        setHistorial(h);
      })
      .catch((err) => setError(parseApiError(err).message))
      .finally(() => setLoading(false));
  }

  useEffect(cargarTodo, [id]);

  async function handleRegistrarMovimiento(e: React.FormEvent) {
    e.preventDefault();
    if (!id) return;
    setMovError(null);
    setGuardando(true);
    try {
      await movimientoService.registrar({
        productoId: Number(id),
        tipo,
        cantidad: Number(cantidad),
      });
      setCantidad("");
      cargarTodo();
    } catch (err) {
      setMovError(parseApiError(err).message);
    } finally {
      setGuardando(false);
    }
  }

  return (
    <div className="min-h-lvh w-full bg-gray-200">
      <Navbar />
      <main className="w-full px-6 py-8 max-w-3xl mx-auto">
        <Link to="/productos" className="text-sm text-cyan-700 hover:underline">← Volver a productos</Link>

        {loading && <p className="text-gray-500 mt-4">Cargando...</p>}
        {error && <p className="text-red-600 mt-4">{error}</p>}

        {!loading && !error && producto && (
          <>
            <div className="bg-white rounded-lg shadow border border-gray-100 p-6 mt-4">
              <div className="flex items-center justify-between">
                <h1 className="text-xl font-bold text-gray-800">{producto.nombre}</h1>
                <span className="text-xs font-semibold uppercase text-cyan-700 bg-cyan-100 px-2 py-1 rounded">
                  {producto.categoriaNombre}
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-1">{producto.descripcion}</p>

              <dl className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                <div><dt className="text-gray-500">SKU</dt><dd className="font-medium text-gray-800">{producto.sku}</dd></div>
                <div><dt className="text-gray-500">Proveedor</dt><dd className="font-medium text-gray-800">{producto.proveedor || "—"}</dd></div>
                <div><dt className="text-gray-500">Precio costo</dt><dd className="font-medium text-gray-800">${producto.precioCosto.toFixed(2)}</dd></div>
                <div><dt className="text-gray-500">Precio venta</dt><dd className="font-medium text-gray-800">${producto.precioVenta.toFixed(2)}</dd></div>
                <div>
                  <dt className="text-gray-500">Stock actual</dt>
                  <dd className={`font-medium ${producto.stockActual <= producto.stockMinimo ? "text-red-600" : "text-gray-800"}`}>
                    {producto.stockActual}
                  </dd>
                </div>
                <div><dt className="text-gray-500">Stock mínimo</dt><dd className="font-medium text-gray-800">{producto.stockMinimo}</dd></div>
              </dl>
            </div>

            {puedeRegistrarMovimiento && (
              <form onSubmit={handleRegistrarMovimiento} className="bg-white rounded-lg shadow border border-gray-100 p-6 mt-6 flex items-end gap-3">
                <div>
                  <label className="text-sm font-medium text-gray-700">Tipo</label>
                  <select value={tipo} onChange={(e) => setTipo(e.target.value as TipoMovimiento)} className="w-full p-2 rounded border border-gray-300 mt-1">
                    <option value="ENTRADA">Entrada</option>
                    <option value="SALIDA">Salida</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Cantidad</label>
                  <input type="number" min="1" value={cantidad} onChange={(e) => setCantidad(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" required />
                </div>
                <button type="submit" disabled={guardando} className="bg-cyan-700 hover:bg-cyan-900 text-white font-semibold py-2 px-4 rounded transition-colors">
                  {guardando ? "Registrando..." : "Registrar movimiento"}
                </button>
                {movError && <p className="text-red-600 text-sm">{movError}</p>}
              </form>
            )}

            <div className="bg-white rounded-lg shadow border border-gray-100 mt-6 overflow-hidden">
              <h2 className="text-sm font-bold text-gray-800 px-4 py-3 border-b border-gray-100">Historial de movimientos</h2>
              {historial.length === 0 ? (
                <p className="text-gray-500 text-sm px-4 py-3">Sin movimientos registrados.</p>
              ) : (
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                    <tr>
                      <th className="px-4 py-2">Tipo</th>
                      <th className="px-4 py-2">Cantidad</th>
                      <th className="px-4 py-2">Usuario</th>
                      <th className="px-4 py-2">Fecha</th>
                    </tr>
                  </thead>
                  <tbody>
                    {historial.map((m) => (
                      <tr key={m.id} className="border-t border-gray-100">
                        <td className="px-4 py-2">
                          <span className={m.tipo === "ENTRADA" ? "text-green-700 font-semibold" : "text-red-600 font-semibold"}>
                            {m.tipo}
                          </span>
                        </td>
                        <td className="px-4 py-2">{m.cantidad}</td>
                        <td className="px-4 py-2">{m.usuario}</td>
                        <td className="px-4 py-2">{new Date(m.fecha).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
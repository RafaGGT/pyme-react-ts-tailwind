import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { ventaService } from "../api/ventas/ventaService";
import { facturaService } from "../api/facturas/facturaService";
import type { DetallesVentaDTO, EstadoVenta } from "../types/venta";
import type { DetallesFacturaDTO } from "../types/factura";
import { parseApiError } from "../api/errorHandling";
import { useHasRole } from "../hooks/useHasRole";

export default function VentaDetallePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const puedeGestionar = useHasRole("ADMIN", "VENDEDOR");

  const [venta, setVenta] = useState<DetallesVentaDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actualizando, setActualizando] = useState(false);
  const [estadoError, setEstadoError] = useState<string | null>(null);

  const [factura, setFactura] = useState<DetallesFacturaDTO | null>(null);
  const [cargandoFactura, setCargandoFactura] = useState(false);
  const [generandoFactura, setGenerandoFactura] = useState(false);
  const [facturaError, setFacturaError] = useState<string | null>(null);

  function cargar() {
    if (!id) return;
    ventaService
      .obtener(Number(id))
      .then(setVenta)
      .catch((err) => setError(parseApiError(err).message))
      .finally(() => setLoading(false));
  }

  useEffect(cargar, [id]);

  useEffect(() => {
    if (!id || venta?.estado !== "COMPLETADA") return;
    setCargandoFactura(true);
    facturaService
      .obtenerPorVenta(Number(id))
      .then(setFactura)
      .catch((err) => {
        // 404 significa simplemente que la venta aún no tiene factura
        if (parseApiError(err).type !== "unknown" && err?.response?.status !== 404) {
          setFacturaError(parseApiError(err).message);
        }
      })
      .finally(() => setCargandoFactura(false));
  }, [id, venta?.estado]);

  async function generarFactura() {
    if (!id) return;
    setFacturaError(null);
    setGenerandoFactura(true);
    try {
      const nuevaFactura = await facturaService.generar({ ventaId: Number(id) });
      navigate(`/facturas/${nuevaFactura.id}`);
    } catch (err) {
      setFacturaError(parseApiError(err).message);
    } finally {
      setGenerandoFactura(false);
    }
  }

  async function cambiarEstado(nuevoEstado: EstadoVenta) {
    if (!id) return;
    setEstadoError(null);
    setActualizando(true);
    try {
      const actualizada = await ventaService.cambiarEstado(Number(id), { estado: nuevoEstado });
      setVenta(actualizada);
    } catch (err) {
      setEstadoError(parseApiError(err).message);
    } finally {
      setActualizando(false);
    }
  }

  return (
    <div className="min-h-lvh w-full bg-gray-200">
      <Navbar />
      <main className="w-full px-6 py-8 max-w-2xl mx-auto">
        <Link to="/ventas" className="text-sm text-cyan-700 hover:underline">← Volver a ventas</Link>

        {loading && <p className="text-gray-500 mt-4">Cargando...</p>}
        {error && <p className="text-red-600 mt-4">{error}</p>}

        {estadoError && (
          <p className="text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2 mt-4">
            {estadoError}
          </p>
        )}

        {!loading && !error && venta && (
          <div className="bg-white rounded-lg shadow border border-gray-100 p-6 mt-4">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold text-gray-800">Venta #{venta.id}</h1>
              <span className="text-xs font-semibold uppercase px-2 py-1 rounded bg-gray-100 text-gray-700">
                {venta.estado}
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-1">
              {new Date(venta.fecha).toLocaleString()} — Vendedor: {venta.usuario}
            </p>

            <table className="w-full text-left text-sm mt-6">
              <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                <tr>
                  <th className="px-3 py-2">Producto ID</th>
                  <th className="px-3 py-2">Cantidad</th>
                  <th className="px-3 py-2">Precio unitario</th>
                  <th className="px-3 py-2">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {venta.items.map((item) => (
                  <tr key={item.id} className="border-t border-gray-100">
                    <td className="px-3 py-2">{item.productoId}</td>
                    <td className="px-3 py-2">{item.cantidad}</td>
                    <td className="px-3 py-2">${item.precioUnitario.toFixed(2)}</td>
                    <td className="px-3 py-2">${item.subtotal.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="text-right font-bold text-gray-800 mt-3">
              Total: ${venta.total.toFixed(2)}
            </div>

            {puedeGestionar && venta.estado !== "ANULADA" && (
              <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
                {venta.estado === "PENDIENTE" && (
                  <button
                    onClick={() => cambiarEstado("COMPLETADA")}
                    disabled={actualizando}
                    className="bg-green-600 hover:bg-green-800 text-white font-semibold py-2 px-4 rounded transition-colors disabled:opacity-50"
                  >
                    Completar venta
                  </button>
                )}
                <button
                  onClick={() => cambiarEstado("ANULADA")}
                  disabled={actualizando}
                  className="bg-red-500 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded transition-colors disabled:opacity-50"
                >
                  Anular venta
                </button>
              </div>
            )}

            {venta.estado === "COMPLETADA" && (
              <div className="mt-6 pt-4 border-t border-gray-100">
                {facturaError && (
                  <p className="text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2 mb-3 text-sm">
                    {facturaError}
                  </p>
                )}

                {cargandoFactura && (
                  <p className="text-sm text-gray-500">Verificando factura...</p>
                )}

                {!cargandoFactura && factura && (
                  <Link
                    to={`/facturas/${factura.id}`}
                    className="inline-block text-sm bg-cyan-700 hover:bg-cyan-900 text-white font-semibold py-2 px-4 rounded transition-colors"
                  >
                    Ver factura {factura.numeroFactura}
                  </Link>
                )}

                {!cargandoFactura && !factura && puedeGestionar && (
                  <button
                    onClick={generarFactura}
                    disabled={generandoFactura}
                    className="text-sm bg-cyan-700 hover:bg-cyan-900 text-white font-semibold py-2 px-4 rounded transition-colors disabled:opacity-50"
                  >
                    {generandoFactura ? "Generando factura..." : "Generar factura"}
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
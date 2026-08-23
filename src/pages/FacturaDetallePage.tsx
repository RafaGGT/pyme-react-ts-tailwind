import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { facturaService } from "../api/facturas/facturaService";
import { ventaService } from "../api/ventas/ventaService";
import type { DetallesFacturaDTO } from "../types/factura";
import type { DetallesVentaDTO } from "../types/venta";
import { parseApiError } from "../api/errorHandling";

const ESTADO_ESTILOS: Record<string, string> = {
  EMITIDA: "bg-green-100 text-green-800",
  ANULADA: "bg-red-100 text-red-800",
};

export default function FacturaDetallePage() {
  const { id } = useParams<{ id: string }>();

  const [factura, setFactura] = useState<DetallesFacturaDTO | null>(null);
  const [venta, setVenta] = useState<DetallesVentaDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    facturaService
      .obtener(Number(id))
      .then((f) => {
        setFactura(f);
        // Los items no viven en billing-service -- se traen de sales-service,
        // usando el ventaId que ya trae la factura.
        return ventaService.obtener(f.ventaId);
      })
      .then(setVenta)
      .catch((err) => setError(parseApiError(err).message))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="min-h-lvh w-full bg-gray-200">
      <Navbar />
      <main className="w-full px-6 py-8 max-w-2xl mx-auto">
        <Link
          to={factura ? `/ventas/${factura.ventaId}` : "/ventas"}
          className="text-sm text-cyan-700 hover:underline"
        >
          ← Volver a la venta
        </Link>

        {loading && <p className="text-gray-500 mt-4">Cargando...</p>}
        {error && <p className="text-red-600 mt-4">{error}</p>}

        {!loading && !error && factura && (
          <div className="bg-white rounded-lg shadow border border-gray-100 p-6 mt-4">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold text-gray-800">
                Factura {factura.numeroFactura}
              </h1>
              <span
                className={`text-xs font-semibold uppercase px-2 py-1 rounded ${ESTADO_ESTILOS[factura.estado]}`}
              >
                {factura.estado}
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-1">
              {new Date(factura.fechaEmision).toLocaleString()} — Emitida por: {factura.usuario}
            </p>
            <p className="text-sm text-gray-500">
              Venta asociada:{" "}
              <Link to={`/ventas/${factura.ventaId}`} className="text-cyan-700 hover:underline">
                #{factura.ventaId}
              </Link>
            </p>

            {venta && (
              <table className="w-full text-left text-sm mt-6">
                <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                  <tr>
                    <th className="px-3 py-2">Nombre</th>
                    <th className="px-3 py-2">Cantidad</th>
                    <th className="px-3 py-2">Precio unitario</th>
                    <th className="px-3 py-2">Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {venta.items.map((item) => (
                    <tr key={item.id} className="border-t border-gray-100">
                      <td className="px-3 py-2">{item.nombre}</td>
                      <td className="px-3 py-2">{item.cantidad}</td>
                      <td className="px-3 py-2">${item.precioUnitario.toFixed(2)}</td>
                      <td className="px-3 py-2">${item.subtotal.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            <div className="mt-6 pt-4 border-t border-gray-100 space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="text-gray-800">${factura.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">IVA</span>
                <span className="text-gray-800">${factura.iva.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-gray-800 pt-1 border-t border-gray-100">
                <span>Total</span>
                <span>${factura.total.toFixed(2)}</span>
              </div>
            </div>

            {factura.urlPdf ? (
              <p className="text-xs text-gray-400 mt-6">
                PDF almacenado ({factura.urlPdf}). La descarga directa aún no está disponible
                desde la aplicación.
              </p>
            ) : (
              <p className="text-xs text-gray-400 mt-6">
                El PDF de esta factura aún no se ha generado.
              </p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
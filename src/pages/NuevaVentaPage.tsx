import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { productoService } from "../api/productos/productoService";
import { ventaService } from "../api/ventas/ventaService";
import type { DetallesProductoDTO } from "../types/producto";
import type { ItemVentaDTO } from "../types/venta";
import { parseApiError } from "../api/errorHandling";

interface LineaVenta {
  productoId: number | "";
  cantidad: string;
}

export default function NuevaVentaPage() {
  const navigate = useNavigate();
  const [productos, setProductos] = useState<DetallesProductoDTO[]>([]);
  const [lineas, setLineas] = useState<LineaVenta[]>([{ productoId: "", cantidad: "1" }]);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    productoService.listar().then(setProductos);
  }, []);

  function agregarLinea() {
    setLineas((prev) => [...prev, { productoId: "", cantidad: "1" }]);
  }

  function quitarLinea(index: number) {
    setLineas((prev) => prev.filter((_, i) => i !== index));
  }

  function actualizarLinea(index: number, campo: keyof LineaVenta, valor: string) {
    setLineas((prev) =>
      prev.map((linea, i) => (i === index ? { ...linea, [campo]: valor } : linea))
    );
  }

  // Total estimado, solo para referencia visual del usuario -- el total
  // real que queda en la venta lo calcula sales-service con el precio
  // verificado en inventory-service, este número puede no coincidir
  // exactamente si el precio cambió entre que cargaste la página y guardaste.
  const totalEstimado = lineas.reduce((acc, linea) => {
    const producto = productos.find((p) => p.id === linea.productoId);
    const cantidad = Number(linea.cantidad) || 0;
    return acc + (producto ? producto.precioVenta * cantidad : 0);
  }, 0);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const items: ItemVentaDTO[] = lineas
      .filter((l) => l.productoId !== "" && Number(l.cantidad) > 0)
      .map((l) => ({ productoId: Number(l.productoId), cantidad: Number(l.cantidad) }));

    if (items.length === 0) {
      setError("Agrega al menos un producto con cantidad válida.");
      return;
    }

    setGuardando(true);
    try {
      const venta = await ventaService.crear({ items });
      navigate(`/ventas/${venta.id}`);
    } catch (err) {
      setError(parseApiError(err).message);
    } finally {
      setGuardando(false);
    }
  }

  return (
    <div className="min-h-lvh w-full bg-gray-50">
      <Navbar />
      <main className="w-full px-6 py-8 max-w-2xl mx-auto">
        <h1 className="text-xl font-bold text-gray-800 mb-6">Nueva venta</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow border border-gray-100 p-6">
          {lineas.map((linea, index) => (
            <div key={index} className="flex gap-3 items-end mb-3">
              <div className="flex-1">
                <label className="text-sm font-medium text-gray-700">Producto</label>
                <select
                  value={linea.productoId}
                  onChange={(e) => actualizarLinea(index, "productoId", e.target.value)}
                  className="w-full p-2 rounded border border-gray-300 mt-1"
                  required
                >
                  <option value="">Selecciona un producto</option>
                  {productos.map((p) => (
                    <option key={p.id} value={p.id} disabled={p.stockActual === 0}>
                      {p.nombre} — Stock: {p.stockActual} — ${p.precioVenta.toFixed(2)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="w-28">
                <label className="text-sm font-medium text-gray-700">Cantidad</label>
                <input
                  type="number"
                  min="1"
                  value={linea.cantidad}
                  onChange={(e) => actualizarLinea(index, "cantidad", e.target.value)}
                  className="w-full p-2 rounded border border-gray-300 mt-1"
                  required
                />
              </div>
              {lineas.length > 1 && (
                <button
                  type="button"
                  onClick={() => quitarLinea(index)}
                  className="text-red-600 hover:text-red-800 text-sm font-semibold pb-2"
                >
                  Quitar
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={agregarLinea}
            className="text-sm text-cyan-700 hover:underline mt-2"
          >
            + Agregar producto
          </button>

          <div className="border-t border-gray-100 mt-6 pt-4 flex items-center justify-between">
            <span className="text-sm text-gray-500">Total estimado: ${totalEstimado.toFixed(2)}</span>
            <button
              type="submit"
              disabled={guardando}
              className="bg-cyan-700 hover:bg-cyan-900 text-white font-semibold py-2 px-6 rounded transition-colors disabled:opacity-50"
            >
              {guardando ? "Registrando..." : "Registrar venta"}
            </button>
          </div>

          {error && <p className="text-red-600 text-sm mt-3">{error}</p>}
        </form>
      </main>
    </div>
  );
}
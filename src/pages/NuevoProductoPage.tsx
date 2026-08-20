import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { productoService } from "../api/productos/productoService";
import { categoriaService } from "../api/categorias/categoriaService";
import type { DetallesCategoriaDTO } from "../types/categoria";
import { parseApiError } from "../api/errorHandling";

export default function NuevoProductoPage() {
  const navigate = useNavigate();
  const [categorias, setCategorias] = useState<DetallesCategoriaDTO[]>([]);

  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [sku, setSku] = useState("");
  const [precioCosto, setPrecioCosto] = useState("");
  const [precioVenta, setPrecioVenta] = useState("");
  const [stockMinimo, setStockMinimo] = useState("");
  const [proveedor, setProveedor] = useState("");
  const [categoriaId, setCategoriaId] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    categoriaService.listar().then(setCategorias).catch(() => {});
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await productoService.crear({
        nombre,
        descripcion,
        sku,
        precioCosto: Number(precioCosto),
        precioVenta: Number(precioVenta),
        stockMinimo: Number(stockMinimo),
        proveedor,
        categoriaId: Number(categoriaId),
      });
      navigate("/productos");
    } catch (err) {
      setError(parseApiError(err).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-lvh w-full bg-gray-50">
      <Navbar />
      <main className="w-full px-6 py-8 max-w-2xl mx-auto">
        <h1 className="text-xl font-bold text-gray-800 mb-6">Nuevo producto</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 border border-gray-100 flex flex-col gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Nombre</label>
            <input value={nombre} onChange={(e) => setNombre(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" required />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Descripción</label>
            <textarea value={descripcion} onChange={(e) => setDescripcion(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" rows={2} />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">SKU</label>
            <input value={sku} onChange={(e) => setSku(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Precio costo</label>
              <input type="number" step="0.01" min="0" value={precioCosto} onChange={(e) => setPrecioCosto(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" required />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Precio venta</label>
              <input type="number" step="0.01" min="0" value={precioVenta} onChange={(e) => setPrecioVenta(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" required />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Stock mínimo</label>
            <input type="number" min="0" value={stockMinimo} onChange={(e) => setStockMinimo(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" required />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Proveedor</label>
            <input value={proveedor} onChange={(e) => setProveedor(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Categoría</label>
            <select value={categoriaId} onChange={(e) => setCategoriaId(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" required>
              <option value="">Selecciona una categoría</option>
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>{c.nombre}</option>
              ))}
            </select>
          </div>

          {error && <p className="text-center text-red-500 bg-red-100 p-2 rounded border border-red-500">{error}</p>}

          <button type="submit" disabled={loading} className="bg-cyan-700 hover:bg-cyan-900 text-white font-bold py-2 px-4 rounded transition-colors">
            {loading ? "Guardando..." : "Registrar producto"}
          </button>
        </form>
      </main>
    </div>
  );
}
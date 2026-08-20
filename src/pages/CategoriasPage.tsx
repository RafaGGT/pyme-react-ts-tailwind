import { useEffect, useState, type FormEvent } from "react";
import Navbar from "../components/Navbar";
import { categoriaService } from "../api/categorias/categoriaService";
import type { DetallesCategoriaDTO } from "../types/categoria";
import { parseApiError, type ApiError } from "../api/errorHandling";
import { useHasRole } from "../hooks/useHasRole";

export default function CategoriasPage() {
  const puedeGestionar = useHasRole("ADMIN", "BODEGUERO");
  const [categorias, setCategorias] = useState<DetallesCategoriaDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ApiError | null>(null);

  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Error específico de eliminar -- separado del error de carga (`error`),
  // para que no oculte la lista cuando falla un delete puntual.
  const [deleteError, setDeleteError] = useState<string | null>(null);

  function cargar() {
    setLoading(true);
    categoriaService
      .listar()
      .then(setCategorias)
      .catch((err) => setError(parseApiError(err)))
      .finally(() => setLoading(false));
  }

  useEffect(cargar, []);

  async function handleCrear(e: FormEvent) {
    e.preventDefault();
    setFormError(null);
    setGuardando(true);
    try {
      await categoriaService.crear({ nombre, descripcion });
      setNombre("");
      setDescripcion("");
      cargar();
    } catch (err) {
      setFormError(parseApiError(err).message);
    } finally {
      setGuardando(false);
    }
  }

  async function handleEliminar(id: number, nombre: string) {
    if (!window.confirm(`¿Eliminar la categoría "${nombre}"?`)) return;
    setDeleteError(null);
    try {
      await categoriaService.eliminar(id);
      setCategorias((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      setDeleteError(parseApiError(err).message);
    }
  }

  return (
    <div className="min-h-lvh w-full bg-gray-50">
      <Navbar />
      <main className="w-full px-6 py-8 max-w-3xl mx-auto">
        <h1 className="text-xl font-bold text-gray-800 mb-6">Categorías</h1>

        {puedeGestionar && (
          <form onSubmit={handleCrear} className="bg-white rounded-lg shadow p-4 border border-gray-100 flex gap-3 items-end mb-6">
            <div className="flex-1">
              <label className="text-sm font-medium text-gray-700">Nombre</label>
              <input value={nombre} onChange={(e) => setNombre(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" required />
            </div>
            <div className="flex-1">
              <label className="text-sm font-medium text-gray-700">Descripción</label>
              <input value={descripcion} onChange={(e) => setDescripcion(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" />
            </div>
            <button type="submit" disabled={guardando} className="bg-cyan-700 hover:bg-cyan-900 text-white font-semibold py-2 px-4 rounded transition-colors">
              {guardando ? "Guardando..." : "Agregar"}
            </button>
          </form>
        )}

        {formError && <p className="text-red-600 mb-4">{formError}</p>}

        {/* Se muestra arriba de la lista, sin ocultarla */}
        {deleteError && (
          <p className="text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2 mb-4">
            {deleteError}
          </p>
        )}

        {loading && <p className="text-gray-500">Cargando categorías...</p>}
        {error && <p className="text-red-600">{error.message}</p>}

        {!loading && !error && (
          <div className="bg-white rounded-lg shadow border border-gray-100 divide-y divide-gray-100">
            {categorias.map((c) => (
              <div key={c.id} className="flex items-center justify-between px-4 py-3">
                <div>
                  <p className="font-medium text-gray-800">{c.nombre}</p>
                  <p className="text-sm text-gray-500">{c.descripcion}</p>
                </div>
                {puedeGestionar && (
                  <button
                    onClick={() => handleEliminar(c.id, c.nombre)}
                    className="text-xs bg-red-500 hover:bg-red-700 text-white font-semibold py-1.5 px-3 rounded transition-colors"
                  >
                    Eliminar
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
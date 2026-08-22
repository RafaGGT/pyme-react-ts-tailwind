import { useState, type FormEvent } from "react";
import { useAuth } from "../context/AuthContext";
import { authService } from "../api/auth/authService";
import { parseApiError, type ApiError } from "../api/errorHandling";
import Navbar from "../components/Navbar";
import type { ModificarUsuarioDTO } from "../types/auth";

export default function PerfilPage() {
  const { usuario, setUsuario } = useAuth();

  const [datos, setDatos] = useState<ModificarUsuarioDTO>({
    nombre: usuario?.nombre ?? "",
    apellido: usuario?.apellido ?? "",
    email: usuario?.email ?? "",
    telefono: usuario?.telefono ?? "",
    direccion: usuario?.direccion ?? "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [exito, setExito] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setDatos({ ...datos, [e.target.name]: e.target.value });
    setExito(false);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!usuario) return;

    setError(null);
    setExito(false);

    // Solo mandamos al backend los campos que realmente cambiaron. El DTO ya
    // soporta actualizacion parcial (los campos ausentes se ignoran), y esto
    // evita reenviar el email sin cambios, que el backend interpreta como un
    // intento de "cambiar" el email y choca contra si mismo al validar duplicados.
    const cambios: ModificarUsuarioDTO = {};
    if (datos.nombre !== usuario.nombre) cambios.nombre = datos.nombre;
    if (datos.apellido !== usuario.apellido) cambios.apellido = datos.apellido;
    if (datos.email !== usuario.email) cambios.email = datos.email;
    if (datos.telefono !== usuario.telefono) cambios.telefono = datos.telefono;
    if (datos.direccion !== usuario.direccion) cambios.direccion = datos.direccion;

    if (Object.keys(cambios).length === 0) {
      setExito(true);
      return;
    }

    setLoading(true);
    try {
      const actualizado = await authService.actualizarUsuario(usuario.username, cambios);
      setUsuario(actualizado);
      setExito(true);
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-lvh w-full bg-gray-50">
      <Navbar />

      <main className="w-full px-6 py-8 max-w-xl mx-auto">
        <h1 className="text-xl font-bold text-gray-800 mb-6">Mi perfil</h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-lg shadow p-6 border border-gray-100 flex flex-col gap-4"
        >
          <div>
            <label htmlFor="nombre" className="text-sm font-medium text-gray-700">Nombre</label>
            <input
              id="nombre"
              name="nombre"
              value={datos.nombre}
              onChange={handleChange}
              className="w-full p-2 rounded border border-gray-300 mt-1"
            />
          </div>

          <div>
            <label htmlFor="apellido" className="text-sm font-medium text-gray-700">Apellido</label>
            <input
              id="apellido"
              name="apellido"
              value={datos.apellido}
              onChange={handleChange}
              className="w-full p-2 rounded border border-gray-300 mt-1"
            />
          </div>

          <div>
            <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={datos.email}
              onChange={handleChange}
              className="w-full p-2 rounded border border-gray-300 mt-1"
            />
          </div>

          <div>
            <label htmlFor="telefono" className="text-sm font-medium text-gray-700">Teléfono</label>
            <input
              id="telefono"
              name="telefono"
              value={datos.telefono}
              onChange={handleChange}
              className="w-full p-2 rounded border border-gray-300 mt-1"
            />
          </div>

          <div>
            <label htmlFor="direccion" className="text-sm font-medium text-gray-700">Dirección</label>
            <input
              id="direccion"
              name="direccion"
              value={datos.direccion}
              onChange={handleChange}
              className="w-full p-2 rounded border border-gray-300 mt-1"
            />
          </div>

          {error && (
            <p className="text-center text-red-500 bg-red-100 p-2 rounded border border-red-500">
              {error.message}
            </p>
          )}

          {exito && (
            <p className="text-center text-green-700 bg-green-100 p-2 rounded border border-green-500">
              Datos actualizados correctamente.
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="bg-cyan-700 hover:bg-cyan-900 text-white font-bold py-2 px-4 rounded transition-colors"
          >
            {loading ? "Guardando..." : "Guardar cambios"}
          </button>
        </form>
      </main>
    </div>
  );
}
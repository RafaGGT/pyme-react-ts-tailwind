import { useEffect, useState } from "react";
import { authService } from "../api/auth/authService";
import { parseApiError, type ApiError } from "../api/errorHandling";
import { useAuth } from "../context/AuthContext";
import type { DetallesUsuarioDTO, Role } from "../types/auth";

const ROLES: Role[] = ["ADMIN", "VENDEDOR", "BODEGUERO", "EMPLEADO"];

interface AdministrarCuentaProps {
  // Username de la cuenta de auth-service vinculada al empleado que se está viendo.
  username: string;
}

// Panel de administración de cuenta (rol + habilitado). Solo debe montarse
// dentro de una vista ya protegida para ADMIN (ver EmpleadoDetallePage) --
// aquí no se vuelve a chequear el rol del que mira, eso es responsabilidad
// del componente padre.
export default function AdministrarCuenta({ username }: AdministrarCuentaProps) {
  const { usuario: yo } = useAuth();
  const [cuenta, setCuenta] = useState<DetallesUsuarioDTO | null>(null);
  const [rolSeleccionado, setRolSeleccionado] = useState<Role>("EMPLEADO");
  const [loading, setLoading] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [exito, setExito] = useState<string | null>(null);

  // El backend rechaza que un ADMIN se modifique a sí mismo por este endpoint --
  // lo reflejamos en la UI para no dejar que ni siquiera se intente.
  const esUnoMismo = yo?.username === username;

  useEffect(() => {
    if (!username) {
      setLoading(false);
      return;
    }
    setLoading(true);
    authService
      .obtenerUsuario(username)
      .then((datos) => {
        setCuenta(datos);
        setRolSeleccionado(datos.role);
      })
      .catch((err) => setError(parseApiError(err)))
      .finally(() => setLoading(false));
  }, [username]);

  async function cambiarRol() {
    setError(null);
    setExito(null);
    setGuardando(true);
    try {
      const actualizado = await authService.administrarCuenta(username, {
        role: rolSeleccionado,
      });
      setCuenta(actualizado);
      setExito("Rol actualizado correctamente.");
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setGuardando(false);
    }
  }

  async function alternarHabilitado() {
    if (!cuenta) return;
    setError(null);
    setExito(null);
    setGuardando(true);
    try {
      const actualizado = await authService.administrarCuenta(username, {
        habilitado: !cuenta.habilitado,
      });
      setCuenta(actualizado);
      setExito(
        actualizado.habilitado ? "Cuenta habilitada." : "Cuenta deshabilitada."
      );
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setGuardando(false);
    }
  }

  return (
    <div className="bg-white rounded-lg shadow border border-gray-100 p-6 mt-6">
      <h2 className="text-sm font-bold text-gray-800 mb-4">Cuenta de acceso</h2>

      {loading && <p className="text-gray-500 text-sm">Cargando cuenta...</p>}

      {!loading && esUnoMismo && (
        <p className="text-gray-500 text-sm">
          No puedes administrar tu propia cuenta desde aquí. Usa{" "}
          <span className="font-medium">Mi perfil</span> para tus datos personales.
        </p>
      )}

      {!loading && !esUnoMismo && cuenta && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500 w-24">Estado</span>
            <span
              className={
                cuenta.habilitado
                  ? "text-green-700 text-sm font-medium"
                  : "text-red-600 text-sm font-medium"
              }
            >
              {cuenta.habilitado ? "Habilitada" : "Deshabilitada"}
            </span>
            <button
              onClick={alternarHabilitado}
              disabled={guardando}
              className={
                cuenta.habilitado
                  ? "ml-auto text-sm bg-red-500 hover:bg-red-700 text-white font-semibold py-1.5 px-3 rounded transition-colors"
                  : "ml-auto text-sm bg-green-600 hover:bg-green-800 text-white font-semibold py-1.5 px-3 rounded transition-colors"
              }
            >
              {cuenta.habilitado ? "Deshabilitar" : "Habilitar"}
            </button>
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="rol" className="text-sm text-gray-500 w-24">
              Rol
            </label>
            <select
              id="rol"
              value={rolSeleccionado}
              onChange={(e) => setRolSeleccionado(e.target.value as Role)}
              className="p-2 rounded border border-gray-300 text-sm"
            >
              {ROLES.map((rol) => (
                <option key={rol} value={rol}>
                  {rol}
                </option>
              ))}
            </select>
            <button
              onClick={cambiarRol}
              disabled={guardando || rolSeleccionado === cuenta.role}
              className="ml-auto text-sm bg-cyan-700 hover:bg-cyan-900 disabled:bg-gray-300 text-white font-semibold py-1.5 px-3 rounded transition-colors"
            >
              Guardar rol
            </button>
          </div>

          {error && (
            <p className="text-sm text-red-600 bg-red-100 p-2 rounded border border-red-500">
              {error.message}
            </p>
          )}
          {exito && (
            <p className="text-sm text-green-700 bg-green-100 p-2 rounded border border-green-500">
              {exito}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
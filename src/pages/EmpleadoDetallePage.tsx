import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { empleadoService } from "../api/empleados/empleadoService";
import { asistenciaService } from "../api/asistencia/asistenciaService";
import type { DetallesEmpleadoDTO, DetallesEmpleadoConSueldoDTO } from "../types/empleado";
import type { DetallesAsistenciaDTO } from "../types/asistencia";
import { parseApiError } from "../api/errorHandling";
import { useHasRole } from "../hooks/useHasRole";
import AdministrarCuenta from "../components/AdministrarCuenta";

function tieneSueldo(e: DetallesEmpleadoDTO | DetallesEmpleadoConSueldoDTO): e is DetallesEmpleadoConSueldoDTO {
  return "sueldo" in e;
}

export default function EmpleadoDetallePage() {
  const { id } = useParams<{ id: string }>();
  const esAdmin = useHasRole("ADMIN");
  const [empleado, setEmpleado] = useState<DetallesEmpleadoDTO | DetallesEmpleadoConSueldoDTO | null>(null);
  const [historial, setHistorial] = useState<DetallesAsistenciaDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    Promise.all([
      empleadoService.obtener(Number(id)),
      asistenciaService.historial(Number(id)),
    ])
      .then(([e, h]) => {
        setEmpleado(e);
        setHistorial(h);
      })
      // El historial puede dar 403 si no eres ADMIN ni el propio empleado --
      // eso es esperado, no lo tratamos como error fatal de la página.
      .catch((err) => setError(parseApiError(err).message))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="min-h-lvh w-full bg-gray-50">
      <Navbar />
      <main className="w-full px-6 py-8 max-w-2xl mx-auto">
        <Link to="/empleados" className="text-sm text-cyan-700 hover:underline">← Volver a empleados</Link>

        {loading && <p className="text-gray-500 mt-4">Cargando...</p>}

        {!loading && empleado && (
          <>
            <div className="bg-white rounded-lg shadow border border-gray-100 p-6 mt-4">
              <h1 className="text-xl font-bold text-gray-800">{empleado.nombre} {empleado.apellido}</h1>
              <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div><dt className="text-gray-500">Cargo</dt><dd className="font-medium text-gray-800">{empleado.cargo}</dd></div>
                <div><dt className="text-gray-500">Departamento</dt><dd className="font-medium text-gray-800">{empleado.departamento}</dd></div>
                <div><dt className="text-gray-500">Contratado</dt><dd className="font-medium text-gray-800">{empleado.fechaContratacion}</dd></div>
                {tieneSueldo(empleado) && (
                  <div><dt className="text-gray-500">Sueldo</dt><dd className="font-medium text-gray-800">${empleado.sueldo.toFixed(2)}</dd></div>
                )}
              </dl>
            </div>

            <div className="bg-white rounded-lg shadow border border-gray-100 mt-6 overflow-hidden">
              <h2 className="text-sm font-bold text-gray-800 px-4 py-3 border-b border-gray-100">Historial de asistencia</h2>
              {error ? (
                <p className="text-gray-500 text-sm px-4 py-3">No tienes permiso para ver este historial.</p>
              ) : historial.length === 0 ? (
                <p className="text-gray-500 text-sm px-4 py-3">Sin registros de asistencia.</p>
              ) : (
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                    <tr>
                      <th className="px-4 py-2">Fecha</th>
                      <th className="px-4 py-2">Entrada</th>
                      <th className="px-4 py-2">Salida</th>
                    </tr>
                  </thead>
                  <tbody>
                    {historial.map((a) => (
                      <tr key={a.id} className="border-t border-gray-100">
                        <td className="px-4 py-2">{a.fecha}</td>
                        <td className="px-4 py-2">{a.horaEntrada}</td>
                        <td className="px-4 py-2">{a.horaSalida ?? "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            {esAdmin && (
              empleado.username
                ? <AdministrarCuenta username={empleado.username} />
                : (
                  <div className="bg-white rounded-lg shadow border border-gray-100 p-6 mt-6">
                    <p className="text-gray-500 text-sm">
                      Este empleado no tiene una cuenta de acceso vinculada (sin username).
                    </p>
                  </div>
                )
            )}
          </>
        )}
      </main>
    </div>
  );
}
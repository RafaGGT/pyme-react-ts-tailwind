import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { empleadoService } from "../api/empleados/empleadoService";
import { parseApiError } from "../api/errorHandling";

export default function NuevoEmpleadoPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [cargo, setCargo] = useState("");
  const [departamento, setDepartamento] = useState("");
  const [fechaContratacion, setFechaContratacion] = useState("");
  const [sueldo, setSueldo] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await empleadoService.registrar({
        username,
        nombre,
        apellido,
        cargo,
        departamento,
        fechaContratacion,
        sueldo: Number(sueldo),
      });
      navigate("/empleados");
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
        <h1 className="text-xl font-bold text-gray-800 mb-6">Nuevo empleado</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 border border-gray-100 flex flex-col gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Username (para su cuenta)</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Nombre</label>
              <input value={nombre} onChange={(e) => setNombre(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" required />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Apellido</label>
              <input value={apellido} onChange={(e) => setApellido(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" required />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Cargo</label>
            <input value={cargo} onChange={(e) => setCargo(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" required />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Departamento</label>
            <input value={departamento} onChange={(e) => setDepartamento(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" required />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Fecha de contratación</label>
            <input type="date" value={fechaContratacion} onChange={(e) => setFechaContratacion(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" required />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Sueldo</label>
            <input type="number" step="0.01" min="0.01" value={sueldo} onChange={(e) => setSueldo(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" required />
          </div>

          {error && <p className="text-center text-red-500 bg-red-100 p-2 rounded border border-red-500">{error}</p>}

          <button type="submit" disabled={loading} className="bg-cyan-700 hover:bg-cyan-900 text-white font-bold py-2 px-4 rounded transition-colors">
            {loading ? "Guardando..." : "Registrar empleado"}
          </button>
        </form>
      </main>
    </div>
  );
}
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import MarcarAsistencia from "./MarcarAsistencia";

export default function Navbar() {
  const { usuario, logout } = useAuth();

  return (
    <header className="w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="w-full px-6 py-4 flex items-center justify-between">
        {/* Izquierda: título + mi perfil */}
        <div className="flex items-center gap-4">
           <Link
            to="/"
          >
            <h1 className="text-lg font-bold text-cyan-800">PYME Manager</h1>
          </Link>
           <MarcarAsistencia />
          <Link
            to="/perfil"
            className="text-sm font-semibold text-cyan-700 border border-cyan-700 hover:bg-cyan-50 py-2 px-4 rounded transition-colors"
          >
            Mi perfil
          </Link>
        </div>

        {/* Centro/derecha: avatar + nombre/rol */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-cyan-700 text-white flex items-center justify-center text-lg font-bold">
            {usuario?.nombre?.charAt(0).toUpperCase()}
          </div>
          <div className="text-right">
            <h2 className="text-sm font-bold text-gray-800">
              Bienvenido, {usuario?.nombre}
            </h2>
            <span className="inline-block text-xs font-semibold uppercase tracking-wide text-cyan-700 bg-cyan-100 px-2 py-0.5 rounded">
              {usuario?.role}
            </span>
          </div>
        </div>

        {/* Extremo derecho: cerrar sesión */}
        <button
          onClick={logout}
          className="text-sm bg-red-500 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded transition-colors"
        >
          Cerrar sesión
        </button>
      </div>
    </header>
  );
}
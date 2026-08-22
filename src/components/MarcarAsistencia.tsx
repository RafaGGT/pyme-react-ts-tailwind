import { useState } from "react";
import { asistenciaService } from "../api/asistencia/asistenciaService";
import { parseApiError } from "../api/errorHandling";

export default function MarcarAsistencia() {
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState<string | null>(null);

  async function marcar(tipo: "entrada" | "salida") {
    setLoading(true);
    setMensaje(null);
    try {
      if (tipo === "entrada") {
        await asistenciaService.marcarEntrada();
        setMensaje("Entrada marcada ✓");
      } else {
        await asistenciaService.marcarSalida();
        setMensaje("Salida marcada ✓");
      }
    } catch (err) {
      setMensaje(parseApiError(err).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => marcar("entrada")}
        disabled={loading}
        className="text-xs bg-green-600 hover:bg-green-800 text-white font-semibold py-1.5 px-3 rounded transition-colors"
      >
        Marcar entrada
      </button>
      <button
        onClick={() => marcar("salida")}
        disabled={loading}
        className="text-xs bg-orange-600 hover:bg-orange-800 text-white font-semibold py-1.5 px-3 rounded transition-colors"
      >
        Marcar salida
      </button>
      {mensaje && <span className="text-xs text-gray-600">{mensaje}</span>}
    </div>
  );
}
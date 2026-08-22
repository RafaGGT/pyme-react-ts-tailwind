import empleadoClient from "../empleados/empleadoClient";
import type { DetallesAsistenciaDTO } from "../../types/asistencia";

export const asistenciaService = {
  marcarEntrada: async () => {
    const { data } = await empleadoClient.post<DetallesAsistenciaDTO>("/asistencia/entrada");
    return data;
  },
  marcarSalida: async () => {
    const { data } = await empleadoClient.post<DetallesAsistenciaDTO>("/asistencia/salida");
    return data;
  },
  historial: async (empleadoId: number) => {
    const { data } = await empleadoClient.get<DetallesAsistenciaDTO[]>(`/asistencia/${empleadoId}`);
    return data;
  },
};
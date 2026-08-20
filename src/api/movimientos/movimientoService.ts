import movimientoClient from "./movimientoClient";
import type { RegistrarMovimientoDTO, DetallesMovimientoDTO } from "../../types/movimiento";

export const movimientoService = {
  historialDeProducto: async (productoId: number) => {
    const { data } = await movimientoClient.get<DetallesMovimientoDTO[]>(
      `/movimientos-stock/producto/${productoId}`
    );
    return data;
  },
  registrar: async (datos: RegistrarMovimientoDTO) => {
    const { data } = await movimientoClient.post<DetallesMovimientoDTO>("/movimientos-stock", datos);
    return data;
  },
};
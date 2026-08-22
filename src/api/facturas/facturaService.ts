import facturaClient from "./facturaClient";
import type { DetallesFacturaDTO, GenerarFacturaDTO } from "../../types/factura";

export const facturaService = {
  obtener: async (id: number) => {
    const { data } = await facturaClient.get<DetallesFacturaDTO>(`/facturas/${id}`);
    return data;
  },
  obtenerPorVenta: async (ventaId: number) => {
    const { data } = await facturaClient.get<DetallesFacturaDTO>(`/facturas/venta/${ventaId}`);
    return data;
  },
  generar: async (datos: GenerarFacturaDTO) => {
    const { data } = await facturaClient.post<DetallesFacturaDTO>("/facturas", datos);
    return data;
  },
};
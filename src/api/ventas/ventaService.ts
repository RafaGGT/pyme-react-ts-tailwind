import ventaClient from "./ventaClient";
import type {
  RegistrarVentaDTO,
  CambiarEstadoVentaDTO,
  DetallesVentaDTO,
} from "../../types/venta";

export const ventaService = {
  listar: async () => {
    const { data } = await ventaClient.get<DetallesVentaDTO[]>("/ventas");
    return data;
  },
  misVentas: async () => {
    const { data } = await ventaClient.get<DetallesVentaDTO[]>("/ventas/mis-ventas");
    return data;
  },
  obtener: async (id: number) => {
    const { data } = await ventaClient.get<DetallesVentaDTO>(`/ventas/${id}`);
    return data;
  },
  crear: async (datos: RegistrarVentaDTO) => {
    const { data } = await ventaClient.post<DetallesVentaDTO>("/ventas", datos);
    return data;
  },
  cambiarEstado: async (id: number, datos: CambiarEstadoVentaDTO) => {
    const { data } = await ventaClient.patch<DetallesVentaDTO>(`/ventas/${id}/estado`, datos);
    return data;
  },
};
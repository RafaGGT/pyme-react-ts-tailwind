import productoClient from "./productoClient";
import type { RegistrarProductoDTO, ModificarProductoDTO, DetallesProductoDTO } from "../../types/producto";

export const productoService = {
  listar: async () => {
    const { data } = await productoClient.get<DetallesProductoDTO[]>("/productos");
    return data;
  },
  obtener: async (id: number) => {
    const { data } = await productoClient.get<DetallesProductoDTO>(`/productos/${id}`);
    return data;
  },
  crear: async (datos: RegistrarProductoDTO) => {
    const { data } = await productoClient.post<DetallesProductoDTO>("/productos", datos);
    return data;
  },
  actualizar: async (id: number, datos: ModificarProductoDTO) => {
    const { data } = await productoClient.put<DetallesProductoDTO>(`/productos/${id}`, datos);
    return data;
  },
  desactivar: async (id: number) => {
    await productoClient.delete(`/productos/${id}`);
  },
};
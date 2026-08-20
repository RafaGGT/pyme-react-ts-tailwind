import categoriaClient from "./categoriaClient";
import type { CategoriaDTO, DetallesCategoriaDTO } from "../../types/categoria";

export const categoriaService = {
  listar: async () => {
    const { data } = await categoriaClient.get<DetallesCategoriaDTO[]>("/categorias");
    return data;
  },
  obtener: async (id: number) => {
    const { data } = await categoriaClient.get<DetallesCategoriaDTO>(`/categorias/${id}`);
    return data;
  },
  crear: async (datos: CategoriaDTO) => {
    const { data } = await categoriaClient.post<DetallesCategoriaDTO>("/categorias", datos);
    return data;
  },
  actualizar: async (id: number, datos: CategoriaDTO) => {
    const { data } = await categoriaClient.put<DetallesCategoriaDTO>(`/categorias/${id}`, datos);
    return data;
  },
  eliminar: async (id: number) => {
    await categoriaClient.delete(`/categorias/${id}`);
  },
};
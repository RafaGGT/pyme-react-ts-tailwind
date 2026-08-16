import clienteClient from "./clienteClient";
import type {
  DetallesClienteDTO,
  RegistrarClientePersonaDTO,
  RegistrarClienteEmpresaDTO,
} from "../../types/cliente";

export const clienteService = {
  listar: async () => {
    const { data } = await clienteClient.get<DetallesClienteDTO[]>("/clientes");
    return data;
  },

  obtener: async (id: number) => {
    const { data } = await clienteClient.get<DetallesClienteDTO>(`/clientes/${id}`);
    return data;
  },

  registrarPersona: async (datos: RegistrarClientePersonaDTO) => {
    const { data } = await clienteClient.post<DetallesClienteDTO>(
      "/clientes/persona",
      datos
    );
    return data;
  },

  registrarEmpresa: async (datos: RegistrarClienteEmpresaDTO) => {
    const { data } = await clienteClient.post<DetallesClienteDTO>(
      "/clientes/empresa",
      datos
    );
    return data;
  },

  desactivar: async (id: number) => {
    await clienteClient.delete(`/clientes/${id}`);
  },
};
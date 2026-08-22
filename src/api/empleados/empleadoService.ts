import empleadoClient from "./empleadoClient";
import type {
  RegistrarEmpleadoDTO,
  ModificarEmpleadoDTO,
  DetallesEmpleadoDTO,
  DetallesEmpleadoConSueldoDTO,
} from "../../types/empleado";

export const empleadoService = {
  listar: async () => {
    const { data } = await empleadoClient.get<DetallesEmpleadoDTO[]>("/empleados");
    return data;
  },
  obtener: async (id: number) => {
    // El backend devuelve CON o SIN sueldo según quién pregunte -- por eso
    // el tipo es la unión de ambos DTOs, no siempre trae `sueldo`.
    const { data } = await empleadoClient.get<DetallesEmpleadoDTO | DetallesEmpleadoConSueldoDTO>(
      `/empleados/${id}`
    );
    return data;
  },
  misDatos: async () => {
    const { data } = await empleadoClient.get<DetallesEmpleadoConSueldoDTO>("/empleados/me");
    return data;
  },
  registrar: async (datos: RegistrarEmpleadoDTO) => {
    const { data } = await empleadoClient.post<DetallesEmpleadoConSueldoDTO>("/empleados", datos);
    return data;
  },
  actualizar: async (id: number, datos: ModificarEmpleadoDTO) => {
    const { data } = await empleadoClient.put<DetallesEmpleadoConSueldoDTO>(`/empleados/${id}`, datos);
    return data;
  },
  desactivar: async (id: number) => {
    await empleadoClient.delete(`/empleados/${id}`);
  },
};
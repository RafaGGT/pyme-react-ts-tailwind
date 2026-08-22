export interface RegistrarEmpleadoDTO {
  username: string;
  nombre: string;
  apellido: string;
  cargo: string;
  departamento: string;
  fechaContratacion: string; // formato YYYY-MM-DD
  sueldo: number;
}

export interface ModificarEmpleadoDTO {
  cargo?: string;
  departamento?: string;
  sueldo?: number;
}

export interface DetallesEmpleadoDTO {
  id: number;
  username: string;
  nombre: string;
  apellido: string;
  cargo: string;
  departamento: string;
  fechaContratacion: string;
  activo: boolean;
}

export interface DetallesEmpleadoConSueldoDTO extends DetallesEmpleadoDTO {
  sueldo: number;
}
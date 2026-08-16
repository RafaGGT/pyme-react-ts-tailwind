export type TipoCliente = "PERSONA" | "EMPRESA";

export interface RegistrarClientePersonaDTO {
  nombre: string;
  apellido: string;
  documentoIdentidad: string;
  email: string;
  telefono: string;
  direccion?: string;
  notas?: string;
}

export interface RegistrarClienteEmpresaDTO {
  razonSocial: string;
  documentoIdentidad: string;
  email: string;
  telefono: string;
  direccion?: string;
  notas?: string;
}

export interface DetallesClienteDTO {
  id: number;
  tipo: TipoCliente;
  nombreParaMostrar: string;
  documentoIdentidad: string;
  email: string;
  telefono: string;
  direccion: string;
  notas: string;
  activo: boolean;
}
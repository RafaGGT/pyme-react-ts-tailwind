export type TipoMovimiento = "ENTRADA" | "SALIDA";

export interface RegistrarMovimientoDTO {
  productoId: number;
  tipo: TipoMovimiento;
  cantidad: number;
}

export interface DetallesMovimientoDTO {
  id: number;
  productoId: number;
  tipo: TipoMovimiento;
  cantidad: number;
  usuario: string;
  fecha: string;
}
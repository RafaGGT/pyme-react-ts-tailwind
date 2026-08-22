export type EstadoFactura = "EMITIDA" | "ANULADA";

export interface GenerarFacturaDTO {
  ventaId: number;
}

export interface DetallesFacturaDTO {
  id: number;
  ventaId: number;
  numeroFactura: string;
  subtotal: number;
  iva: number;
  total: number;
  estado: EstadoFactura;
  urlPdf: string | null;
  usuario: string;
  fechaEmision: string;
}
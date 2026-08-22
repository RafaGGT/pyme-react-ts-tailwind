export type EstadoVenta = "PENDIENTE" | "COMPLETADA" | "ANULADA";

// El precio ya no se envía desde el cliente -- sales-service lo obtiene
// del precio real en inventory-service, nunca confía en lo que mande el frontend.
export interface ItemVentaDTO {
  productoId: number;
  cantidad: number;
}

export interface RegistrarVentaDTO {
  items: ItemVentaDTO[];
}

export interface CambiarEstadoVentaDTO {
  estado: EstadoVenta;
}

export interface DetalleVentaDTO {
  id: number;
  productoId: number;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export interface DetallesVentaDTO {
  id: number;
  fecha: string;
  total: number;
  estado: EstadoVenta;
  usuario: string;
  items: DetalleVentaDTO[];
}
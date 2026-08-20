export interface RegistrarProductoDTO {
  nombre: string;
  descripcion?: string;
  sku: string;
  precioCosto: number;
  precioVenta: number;
  stockMinimo: number;
  proveedor?: string;
  categoriaId: number;
}

export interface ModificarProductoDTO {
  nombre?: string;
  descripcion?: string;
  precioCosto?: number;
  precioVenta?: number;
  stockMinimo?: number;
  proveedor?: string;
  categoriaId?: number;
}

export interface DetallesProductoDTO {
  id: number;
  nombre: string;
  descripcion: string;
  sku: string;
  precioCosto: number;
  precioVenta: number;
  stockActual: number;
  stockMinimo: number;
  proveedor: string;
  activo: boolean;
  categoriaId: number;
  categoriaNombre: string;
}
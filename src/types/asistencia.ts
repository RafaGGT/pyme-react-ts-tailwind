export interface DetallesAsistenciaDTO {
  id: number;
  empleadoId: number;
  fecha: string;
  horaEntrada: string;
  horaSalida: string | null;
}
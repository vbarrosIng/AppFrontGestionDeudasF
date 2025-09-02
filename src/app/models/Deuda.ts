export interface Deuda {
  id: string;
  usuarioId: string;
  total: number;
  estado: number;
  fechaCreacion: Date;
  fechaPago?: Date;
}
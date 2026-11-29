export interface IncidenciasPorColegio {
  colegio: string;
  departamento: string;
  tipoZona: string;
  totalIncidencias: number;
  pendientes: number;
  resueltas: number;
  altaOCritica: number;
  porcentajeResolucion: number | null;
  ultimaIncidencia: string | null;
}
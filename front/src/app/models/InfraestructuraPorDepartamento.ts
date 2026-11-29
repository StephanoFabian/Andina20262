export interface InfraestructuraPorDepartamento {
  departamento: string;
  tipoZona: string;
  totalColegios: number;
  totalAulas: number;
  capacidadTotal: number;
  promedioCapacidadPorAula: number | null;
  porcentajeCapacidadNacional: number | null;
}
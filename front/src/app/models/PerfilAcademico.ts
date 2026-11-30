export interface PerfilAcademico {
  idPerfilAcademico?: number;
  detallePA: string;
  notasPA: number;
  /** Estudiante al que pertenece (los perfiles antiguos pueden no tenerlo) */
  idPersona?: number | null;
  nombrePersona?: string | null;
}

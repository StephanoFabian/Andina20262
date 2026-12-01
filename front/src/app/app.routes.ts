import { Routes } from '@angular/router';
import { rutasEdisson } from './edisson.routes';
import { authGuard, escrituraGuard, lecturaGuard } from './core/auth.guard';
export const routes: Routes = [
  ...rutasEdisson,
  {
    path: 'login',
    loadComponent: () =>
      import('./components/logincomponent/logincomponent').then(
        (m) => m.LoginComponent,
      ),
  },
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./components/landingcomponent/landingcomponent').then(
        (m) => m.LandingComponent,
      ),
  },
  {
    path: 'registro',
    loadComponent: () =>
      import('./components/registrocomponent/registrocomponent').then(
        (m) => m.RegistroComponent,
      ),
  },
  {
    path: 'inicio',
    canActivate: [authGuard, lecturaGuard],
    loadComponent: () =>
      import('./components/homecomponent/homecomponent').then(
        (m) => m.HomeComponent,
      ),
  },
  {
    path: 'grados',
    canActivate: [authGuard, lecturaGuard],
    loadComponent: () =>
      import('./components/gradoscomponent/gradoscomponent').then(
        (m) => m.GradoComponent,
      ),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'listar' },
      {
        path: 'listar',
        loadComponent: () =>
          import('./components/gradoscomponent/listarcomponent/listarcomponent').then(
            (m) => m.GradoListarComponent,
          ),
      },
      {
        path: 'insertar',
        canActivate: [escrituraGuard],
        data: { modulo: 'grados' },
        loadComponent: () =>
          import('./components/gradoscomponent/insertarcomponent/insertarcomponent').then(
            (m) => m.GradoInsertarComponent,
          ),
      },
      {
        path: 'editar/:id',
        canActivate: [escrituraGuard],
        data: { modulo: 'grados' },
        loadComponent: () =>
          import('./components/gradoscomponent/actualizarcomponent/actualizarcomponent').then(
            (m) => m.GradoActualizarComponent,
          ),
      },
    ],
  },
  {
    path: 'periodos-academicos',
    canActivate: [authGuard, lecturaGuard],
    loadComponent: () =>
      import('./components/periodos-academicoscomponent/periodos-academicoscomponent').then(
        (m) => m.PeriodoAcademicoComponent,
      ),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'listar' },
      {
        path: 'listar',
        loadComponent: () =>
          import('./components/periodos-academicoscomponent/listarcomponent/listarcomponent').then(
            (m) => m.PeriodoAcademicoListarComponent,
          ),
      },
      {
        path: 'reportes',
        loadComponent: () =>
          import('./components/periodos-academicoscomponent/reportecomponent/reportecomponent').then(
            (m) => m.PeriodoAcademicoReporteComponent,
          ),
      },
      {
        path: 'insertar',
        canActivate: [escrituraGuard],
        data: { modulo: 'periodos-academicos' },
        loadComponent: () =>
          import('./components/periodos-academicoscomponent/insertarcomponent/insertarcomponent').then(
            (m) => m.PeriodoAcademicoInsertarComponent,
          ),
      },
      {
        path: 'editar/:id',
        canActivate: [escrituraGuard],
        data: { modulo: 'periodos-academicos' },
        loadComponent: () =>
          import('./components/periodos-academicoscomponent/actualizarcomponent/actualizarcomponent').then(
            (m) => m.PeriodoAcademicoActualizarComponent,
          ),
      },
    ],
  },
  {
    path: 'matriculas',
    canActivate: [authGuard, lecturaGuard],
    loadComponent: () =>
      import('./components/matriculascomponent/matriculascomponent').then(
        (m) => m.MatriculaComponent,
      ),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'listar' },
      {
        path: 'listar',
        loadComponent: () =>
          import('./components/matriculascomponent/listarcomponent/listarcomponent').then(
            (m) => m.MatriculaListarComponent,
          ),
      },
      {
        path: 'reportes',
        loadComponent: () =>
          import('./components/matriculascomponent/reportecomponent/reportecomponent').then(
            (m) => m.MatriculaReporteComponent,
          ),
      },
      {
        path: 'insertar',
        canActivate: [escrituraGuard],
        data: { modulo: 'matriculas' },
        loadComponent: () =>
          import('./components/matriculascomponent/insertarcomponent/insertarcomponent').then(
            (m) => m.MatriculaInsertarComponent,
          ),
      },
      {
        path: 'editar/:id',
        canActivate: [escrituraGuard],
        data: { modulo: 'matriculas' },
        loadComponent: () =>
          import('./components/matriculascomponent/actualizarcomponent/actualizarcomponent').then(
            (m) => m.MatriculaActualizarComponent,
          ),
      },
    ],
  },
  {
    path: 'detalles-matricula',
    canActivate: [authGuard, lecturaGuard],
    loadComponent: () =>
      import('./components/detalles-matriculacomponent/detalles-matriculacomponent').then(
        (m) => m.DetalleMatriculaComponent,
      ),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'listar' },
      {
        path: 'listar',
        loadComponent: () =>
          import('./components/detalles-matriculacomponent/listarcomponent/listarcomponent').then(
            (m) => m.DetalleMatriculaListarComponent,
          ),
      },
      {
        path: 'reportes',
        loadComponent: () =>
          import('./components/detalles-matriculacomponent/reportecomponent/reportecomponent').then(
            (m) => m.DetalleMatriculaReporteComponent,
          ),
      },
      {
        path: 'insertar',
        canActivate: [escrituraGuard],
        data: { modulo: 'detalles-matricula' },
        loadComponent: () =>
          import('./components/detalles-matriculacomponent/insertarcomponent/insertarcomponent').then(
            (m) => m.DetalleMatriculaInsertarComponent,
          ),
      },
      {
        path: 'editar/:id',
        canActivate: [escrituraGuard],
        data: { modulo: 'detalles-matricula' },
        loadComponent: () =>
          import('./components/detalles-matriculacomponent/actualizarcomponent/actualizarcomponent').then(
            (m) => m.DetalleMatriculaActualizarComponent,
          ),
      },
    ],
  },

  {
    path: 'colegios',
    canActivate: [authGuard, lecturaGuard],
    loadComponent: () =>
      import('./components/colegioscomponent/colegioscomponent').then(
        (m) => m.ColegioComponent,
      ),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'listar' },
      {
        path: 'listar',
        loadComponent: () =>
          import('./components/colegioscomponent/listarcomponent/listarcomponent').then(
            (m) => m.ColegioListarComponent,
          ),
      },
      {
        path: 'insertar',
        canActivate: [escrituraGuard],
        data: { modulo: 'colegios' },
        loadComponent: () =>
          import('./components/colegioscomponent/insertarcomponent/insertarcomponent').then(
            (m) => m.ColegioInsertarComponent,
          ),
      },
      {
        path: 'editar/:id',
        canActivate: [escrituraGuard],
        data: { modulo: 'colegios' },
        loadComponent: () =>
          import('./components/colegioscomponent/actualizarcomponent/actualizarcomponent').then(
            (m) => m.ColegioActualizarComponent,
          ),
      },
    ],
  },
  {
    path: 'aulas',
    canActivate: [authGuard, lecturaGuard],
    loadComponent: () =>
      import('./components/aulascomponent/aulascomponent').then(
        (m) => m.AulaComponent,
      ),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'listar' },
      {
        path: 'listar',
        loadComponent: () =>
          import('./components/aulascomponent/listarcomponent/listarcomponent').then(
            (m) => m.AulaListarComponent,
          ),
      },
      {
        path: 'insertar',
        canActivate: [escrituraGuard],
        data: { modulo: 'aulas' },
        loadComponent: () =>
          import('./components/aulascomponent/insertarcomponent/insertarcomponent').then(
            (m) => m.AulaInsertarComponent,
          ),
      },
      {
        path: 'editar/:id',
        canActivate: [escrituraGuard],
        data: { modulo: 'aulas' },
        loadComponent: () =>
          import('./components/aulascomponent/actualizarcomponent/actualizarcomponent').then(
            (m) => m.AulaActualizarComponent,
          ),
      },
    ],
  },

  {
    path: 'sesiones-virtuales',
    canActivate: [authGuard, lecturaGuard],
    loadComponent: () =>
      import('./components/sesiones-virtualescomponent/sesiones-virtualescomponent').then(
        (m) => m.SesionVirtualComponent,
      ),
    children: [
      {
        path: 'sala/:id',
        loadComponent: () =>
          import('./components/sesiones-virtualescomponent/videollamadacomponent/videollamadacomponent').then(
            (m) => m.VideollamadaComponent,
          ),
      },
      { path: '', pathMatch: 'full', redirectTo: 'listar' },
      {
        path: 'listar',
        loadComponent: () =>
          import('./components/sesiones-virtualescomponent/listarcomponent/listarcomponent').then(
            (m) => m.SesionVirtualListarComponent,
          ),
      },
      {
        path: 'insertar',
        canActivate: [escrituraGuard],
        data: { modulo: 'sesiones-virtuales' },
        loadComponent: () =>
          import('./components/sesiones-virtualescomponent/insertarcomponent/insertarcomponent').then(
            (m) => m.SesionVirtualInsertarComponent,
          ),
      },
      {
        path: 'editar/:id',
        canActivate: [escrituraGuard],
        data: { modulo: 'sesiones-virtuales' },
        loadComponent: () =>
          import('./components/sesiones-virtualescomponent/actualizarcomponent/actualizarcomponent').then(
            (m) => m.SesionVirtualActualizarComponent,
          ),
      },
    ],
  },
  {
    path: 'incidencias',
    canActivate: [authGuard, lecturaGuard],
    loadComponent: () =>
      import('./components/incidenciascomponent/incidenciascomponent').then(
        (m) => m.IncidenciaComponent,
      ),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'listar' },
      {
        path: 'listar',
        loadComponent: () =>
          import('./components/incidenciascomponent/listarcomponent/listarcomponent').then(
            (m) => m.IncidenciaListarComponent,
          ),
      },
      {
        path: 'insertar',
        canActivate: [escrituraGuard],
        data: { modulo: 'incidencias' },
        loadComponent: () =>
          import('./components/incidenciascomponent/insertarcomponent/insertarcomponent').then(
            (m) => m.IncidenciaInsertarComponent,
          ),
      },
      {
        path: 'editar/:id',
        canActivate: [escrituraGuard],
        data: { modulo: 'incidencias' },
        loadComponent: () =>
          import('./components/incidenciascomponent/actualizarcomponent/actualizarcomponent').then(
            (m) => m.IncidenciaActualizarComponent,
          ),
      },
    ],
  },
  {
    path: 'asistencias',
    canActivate: [authGuard, lecturaGuard],
    loadComponent: () =>
      import('./components/asistenciascomponent/asistenciascomponent').then(
        (m) => m.AsistenciaComponent,
      ),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'listar' },
      {
        path: 'listar',
        loadComponent: () =>
          import('./components/asistenciascomponent/listarcomponent/listarcomponent').then(
            (m) => m.AsistenciaListarComponent,
          ),
      },
      {
        path: 'insertar',
        canActivate: [escrituraGuard],
        data: { modulo: 'asistencias' },
        loadComponent: () =>
          import('./components/asistenciascomponent/insertarcomponent/insertarcomponent').then(
            (m) => m.AsistenciaInsertarComponent,
          ),
      },
      {
        path: 'editar/:id',
        canActivate: [escrituraGuard],
        data: { modulo: 'asistencias' },
        loadComponent: () =>
          import('./components/asistenciascomponent/actualizarcomponent/actualizarcomponent').then(
            (m) => m.AsistenciaActualizarComponent,
          ),
      },
    ],
  },
  {
    path: 'personas',
    canActivate: [authGuard, lecturaGuard],
    loadComponent: () =>
      import('./components/personascomponent/personascomponent').then(
        (m) => m.PersonaComponent,
      ),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'listar' },
      {
        path: 'listar',
        loadComponent: () =>
          import('./components/personascomponent/listarcomponent/listarcomponent').then(
            (m) => m.PersonaListarComponent,
          ),
      },
      {
        path: 'reportes',
        canActivate: [escrituraGuard],
        data: { modulo: 'personas' },
        loadComponent: () =>
          import('./components/personascomponent/reportecomponent/reportecomponent').then(
            (m) => m.PersonaReporteComponent,
          ),
      },
      {
        path: 'insertar',
        canActivate: [escrituraGuard],
        data: { modulo: 'personas' },
        loadComponent: () =>
          import('./components/personascomponent/insertarcomponent/insertarcomponent').then(
            (m) => m.PersonaInsertarComponent,
          ),
      },
      {
        path: 'editar/:id',
        canActivate: [escrituraGuard],
        data: { modulo: 'personas' },
        loadComponent: () =>
          import('./components/personascomponent/actualizarcomponent/actualizarcomponent').then(
            (m) => m.PersonaActualizarComponent,
          ),
      },
    ],
  },
  {
    path: 'roles',
    canActivate: [authGuard, lecturaGuard],
    loadComponent: () =>
      import('./components/rolescomponent/rolescomponent').then(
        (m) => m.RolComponent,
      ),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'listar' },
      {
        path: 'listar',
        loadComponent: () =>
          import('./components/rolescomponent/listarcomponent/listarcomponent').then(
            (m) => m.RolListarComponent,
          ),
      },
      {
        path: 'reportes',
        loadComponent: () =>
          import('./components/rolescomponent/reportecomponent/reportecomponent').then(
            (m) => m.RolReporteComponent,
          ),
      },
      {
        path: 'insertar',
        canActivate: [escrituraGuard],
        data: { modulo: 'roles' },
        loadComponent: () =>
          import('./components/rolescomponent/insertarcomponent/insertarcomponent').then(
            (m) => m.RolInsertarComponent,
          ),
      },
      {
        path: 'editar/:id',
        canActivate: [escrituraGuard],
        data: { modulo: 'roles' },
        loadComponent: () =>
          import('./components/rolescomponent/actualizarcomponent/actualizarcomponent').then(
            (m) => m.RolActualizarComponent,
          ),
      },
    ],
  },
  {
    path: 'perfiles-academicos',
    canActivate: [authGuard, lecturaGuard],
    loadComponent: () =>
      import('./components/perfiles-academicoscomponent/perfiles-academicoscomponent').then(
        (m) => m.PerfilAcademicoComponent,
      ),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'listar' },
      {
        path: 'listar',
        loadComponent: () =>
          import('./components/perfiles-academicoscomponent/listarcomponent/listarcomponent').then(
            (m) => m.PerfilAcademicoListarComponent,
          ),
      },
      {
        path: 'reportes',
        loadComponent: () =>
          import('./components/perfiles-academicoscomponent/reportecomponent/reportecomponent').then(
            (m) => m.PerfilAcademicoReporteComponent,
          ),
      },
      {
        path: 'insertar',
        canActivate: [escrituraGuard],
        data: { modulo: 'perfiles-academicos' },
        loadComponent: () =>
          import('./components/perfiles-academicoscomponent/insertarcomponent/insertarcomponent').then(
            (m) => m.PerfilAcademicoInsertarComponent,
          ),
      },
      {
        path: 'editar/:id',
        canActivate: [escrituraGuard],
        data: { modulo: 'perfiles-academicos' },
        loadComponent: () =>
          import('./components/perfiles-academicoscomponent/actualizarcomponent/actualizarcomponent').then(
            (m) => m.PerfilAcademicoActualizarComponent,
          ),
      },
    ],
  },

  {
    path: 'curso',
    loadComponent: () => import('./components/cursocomponent/cursocomponent').then((m) => m.Cursocomponent),
    canActivate: [authGuard, lecturaGuard],
    children: [
      {
        path: '',
        redirectTo: 'listar',
        pathMatch: 'full',
      },
      {
        path: 'listar',
        loadComponent: () => import('./components/cursocomponent/qlistarcomponent/qlistarcomponent').then((m) => m.Qlistarcomponent),
      },
      {
        path: 'insertar',
        loadComponent: () => import('./components/cursocomponent/qinsertarcomponent/qinsertarcomponent').then((m) => m.Qinsertarcomponent),
        canActivate: [escrituraGuard],
        data: { modulo: 'curso' },
      },
      {
        path: 'editar/:id',
        loadComponent: () => import('./components/cursocomponent/qactualizarcomponent/qactualizarcomponent').then((m) => m.Qactualizarcomponent),
        canActivate: [escrituraGuard],
        data: { modulo: 'curso' },
      },
      {
        path: 'area',
        loadComponent: () => import('./components/cursocomponent/qareacomponent/qareacomponent').then((m) => m.Qareacomponent),
      },
    ],
  },
  {
    path: 'asignacion',
    loadComponent: () => import('./components/asignacioncomponent/asignacioncomponent').then((m) => m.Asignacioncomponent),
    canActivate: [authGuard, lecturaGuard],
    children: [
      {
        path: '',
        redirectTo: 'listar',
        pathMatch: 'full',
      },
      {
        path: 'listar',
        loadComponent: () => import('./components/asignacioncomponent/asiglistarcomponent/asiglistarcomponent').then((m) => m.Asiglistarcomponent),
      },
      {
        path: 'insertar',
        loadComponent: () => import('./components/asignacioncomponent/asiginsertarcomponent/asiginsertarcomponent').then((m) => m.Asiginsertarcomponent),
        canActivate: [escrituraGuard],
        data: { modulo: 'asignacion' },
      },
      {
        path: 'editar/:id',
        loadComponent: () => import('./components/asignacioncomponent/asigactualizarcomponent/asigactualizarcomponent').then((m) => m.Asigactualizarcomponent),
        canActivate: [escrituraGuard],
        data: { modulo: 'asignacion' },
      },
      {
        path: 'filtro',
        loadComponent: () => import('./components/asignacioncomponent/asigfiltrocomponent/asigfiltrocomponent').then((m) => m.Asigfiltrocomponent),
      },
    ],
  },
  {
    path: 'horario',
    loadComponent: () => import('./components/horariocomponent/horariocomponent').then((m) => m.Horariocomponent),
    canActivate: [authGuard, lecturaGuard],
    children: [
      {
        path: '',
        redirectTo: 'listar',
        pathMatch: 'full',
      },
      {
        path: 'listar',
        loadComponent: () => import('./components/horariocomponent/horalistarcomponent/horalistarcomponent').then((m) => m.Horalistarcomponent),
      },
      {
        path: 'insertar',
        loadComponent: () => import('./components/horariocomponent/horainsertarcomponent/horainsertarcomponent').then((m) => m.Horainsertarcomponent),
        canActivate: [escrituraGuard],
        data: { modulo: 'horario' },
      },
      {
        path: 'editar/:id',
        loadComponent: () => import('./components/horariocomponent/horaactualizarcomponent/horaactualizarcomponent').then((m) => m.Horaactualizarcomponent),
        canActivate: [escrituraGuard],
        data: { modulo: 'horario' },
      },
      {
        path:'persona/:idPersona',
        loadComponent: () => import('./components/horariocomponent/horariopersonacomponent/horariopersonacomponent').then((m) => m.Horariopersonacomponent),
      },
    ],
  },
  {
    path: 'mi-perfil',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/mi-perfilcomponent/mi-perfilcomponent').then((m) => m.MiPerfilComponent),
  },
  { path: '**', redirectTo: '' },
];

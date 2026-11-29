import { Routes } from '@angular/router';
import { rutasEdisson } from './edisson.routes';
import { authGuard, escrituraGuard, lecturaGuard } from './core/auth.guard';
import { Cursocomponent } from './components/cursocomponent/cursocomponent';
import { Qlistarcomponent } from './components/cursocomponent/qlistarcomponent/qlistarcomponent';
import { Qinsertarcomponent } from './components/cursocomponent/qinsertarcomponent/qinsertarcomponent';
import { Qactualizarcomponent } from './components/cursocomponent/qactualizarcomponent/qactualizarcomponent';
import { Qareacomponent } from './components/cursocomponent/qareacomponent/qareacomponent';
import { Asignacioncomponent } from './components/asignacioncomponent/asignacioncomponent';
import { Asiglistarcomponent } from './components/asignacioncomponent/asiglistarcomponent/asiglistarcomponent';
import { Asiginsertarcomponent } from './components/asignacioncomponent/asiginsertarcomponent/asiginsertarcomponent';
import { Asigactualizarcomponent } from './components/asignacioncomponent/asigactualizarcomponent/asigactualizarcomponent';
import { Asigfiltrocomponent } from './components/asignacioncomponent/asigfiltrocomponent/asigfiltrocomponent';
import { Horariocomponent } from './components/horariocomponent/horariocomponent';
import { Horalistarcomponent } from './components/horariocomponent/horalistarcomponent/horalistarcomponent';
import { Horainsertarcomponent } from './components/horariocomponent/horainsertarcomponent/horainsertarcomponent';
import { Horaactualizarcomponent } from './components/horariocomponent/horaactualizarcomponent/horaactualizarcomponent';
import { Horariopersonacomponent } from './components/horariocomponent/horariopersonacomponent/horariopersonacomponent';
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
  { path: '**', redirectTo: '' },

  {
    path: 'curso',
    component: Cursocomponent,
    children: [
      {
        path: '',
        redirectTo: 'listar',
        pathMatch: 'full',
      },
      {
        path: 'listar',
        component: Qlistarcomponent,
      },
      {
        path: 'insertar',
        component: Qinsertarcomponent,
      },
      {
        path: 'editar/:id',
        component: Qactualizarcomponent,
      },
      {
        path: 'area',
        component: Qareacomponent,
      },
    ],
  },
  {
    path: 'asignacion',
    component: Asignacioncomponent,
    children: [
      {
        path: '',
        redirectTo: 'listar',
        pathMatch: 'full',
      },
      {
        path: 'listar',
        component: Asiglistarcomponent,
      },
      {
        path: 'insertar',
        component: Asiginsertarcomponent,
      },
      {
        path: 'editar/:id',
        component: Asigactualizarcomponent,
      },
      {
        path: 'filtro',
        component: Asigfiltrocomponent,
      },
    ],
  },
  {
    path: 'horario',
    component: Horariocomponent,
    children: [
      {
        path: '',
        redirectTo: 'listar',
        pathMatch: 'full',
      },
      {
        path: 'listar',
        component: Horalistarcomponent,
      },
      {
        path: 'insertar',
        component: Horainsertarcomponent,
      },
      {
        path: 'editar/:id',
        component: Horaactualizarcomponent,
      },
      {
        path:'persona/:idPersona',
        component:Horariopersonacomponent,
      },
    ],
  },
];

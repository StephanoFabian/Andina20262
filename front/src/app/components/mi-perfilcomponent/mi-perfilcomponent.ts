import { DecimalPipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { AuthService } from '../../core/auth.service';
import { Persona } from '../../models/Persona';
import { PerfilAcademico } from '../../models/PerfilAcademico';
import { PersonaService } from '../../services/personas.service';
import { PerfilAcademicoService } from '../../services/perfiles-academicos.service';
import { mensajeError } from '../../services/errores';
import { SesionUsuario } from '../compartido/sesion-usuario';

/** «Mi perfil»: datos de la persona que inició sesión y sus perfiles académicos */
@Component({
  selector: 'app-mi-perfil',
  imports: [RouterLink, DecimalPipe, MatButtonModule, MatIconModule, MatProgressBarModule],
  template: `
    <section class="page narrow">
      <a class="back-link" routerLink="/inicio">← Volver al inicio</a>
      <h1>Mi perfil</h1>
      @if (cargando() > 0) { <mat-progress-bar mode="indeterminate" /> }
      @if (error()) { <div class="notice error" role="alert">{{ error() }}</div> }

      <div class="panel mi-perfil-datos">
        <span class="avatar mi-perfil-avatar" aria-hidden="true">{{ usuario.iniciales() }}</span>
        <div>
          <h2>{{ usuario.nombre() }}</h2>
          <p class="nota">{{ usuario.rol() }}</p>
        </div>
        @if (persona(); as p) {
          <dl class="mi-perfil-lista">
            <dt>Correo</dt><dd>{{ p.emailPersona }}</dd>
            <dt>Fecha de nacimiento</dt><dd>{{ p.fechaNacimientoPersona || '—' }}</dd>
            <dt>Estado</dt><dd>{{ p.estadoPersona }}</dd>
          </dl>
        }
      </div>

      <h2>Mi perfil académico</h2>
      <div class="panel">
        @if (perfiles().length) {
          <div class="mi-perfil-resumen">
            <span><b>{{ perfiles().length }}</b> {{ perfiles().length === 1 ? 'registro' : 'registros' }}</span>
            <span>Promedio: <b>{{ promedio() | number: '1.0-2' }}</b> / 20</span>
            <span [class.texto-error]="promedio() < 11">{{ promedio() >= 11 ? 'Aprobado' : 'Necesita refuerzo' }}</span>
          </div>
          <table class="mi-perfil-tabla">
            <thead><tr><th>Detalle</th><th class="numero">Nota</th></tr></thead>
            <tbody>
              @for (pa of perfiles(); track pa.idPerfilAcademico) {
                <tr>
                  <td>{{ pa.detallePA }}</td>
                  <td class="numero" [class.texto-error]="pa.notasPA < 11">{{ pa.notasPA | number: '1.0-2' }}</td>
                </tr>
              }
            </tbody>
          </table>
        } @else if (!cargando()) {
          <p class="nota">Aún no tienes perfiles académicos registrados.</p>
        }
        @if (puedeGestionar()) {
          <a mat-stroked-button routerLink="/perfiles-academicos"><mat-icon aria-hidden="true">insights</mat-icon>Ver todos los perfiles académicos</a>
        }
      </div>
    </section>
  `,
  styles: `
    .mi-perfil-datos { display: flex; flex-wrap: wrap; align-items: center; gap: var(--espacio-3, 24px); margin-bottom: var(--espacio-3, 24px); }
    .mi-perfil-datos h2 { margin: 0; }
    .mi-perfil-avatar { width: 64px; height: 64px; font-size: 1.5rem; display: inline-flex; align-items: center; justify-content: center; }
    .mi-perfil-lista { display: grid; grid-template-columns: auto 1fr; gap: 4px 16px; margin: 0; flex-basis: 100%; }
    .mi-perfil-lista dt { color: var(--andina-texto-secundario, #75827a); }
    .mi-perfil-lista dd { margin: 0; }
    .mi-perfil-resumen { display: flex; flex-wrap: wrap; gap: 24px; margin-bottom: 12px; }
    .mi-perfil-tabla { width: 100%; border-collapse: collapse; margin-bottom: 16px; }
    .mi-perfil-tabla th, .mi-perfil-tabla td { padding: 8px; border-bottom: 1px solid var(--andina-borde, #e4e9e4); text-align: left; }
    .mi-perfil-tabla .numero { text-align: right; font-variant-numeric: tabular-nums; }
    .texto-error { color: var(--andina-error, #9d3e32); font-weight: 600; }
  `,
})
export class MiPerfilComponent implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly personas = inject(PersonaService);
  private readonly perfilesService = inject(PerfilAcademicoService);
  readonly usuario = inject(SesionUsuario);

  readonly persona = signal<Persona | null>(null);
  readonly perfiles = signal<PerfilAcademico[]>([]);
  readonly cargando = signal(0);
  readonly error = signal('');
  readonly promedio = computed(() => {
    const p = this.perfiles();
    return p.length ? p.reduce((s, x) => s + (x.notasPA ?? 0), 0) / p.length : 0;
  });
  readonly puedeGestionar = computed(() =>
    ['ADMIN', 'ADMIN_ESCUELA', 'ESPECIALISTA', 'LOCAL', 'DOCENTE'].some((r) => this.auth.roles().includes(r)),
  );

  ngOnInit(): void {
    const id = Number(this.auth.claims()?.sub);
    if (Number.isFinite(id)) {
      this.cargando.update((n) => n + 1);
      this.personas.listId(id).subscribe({
        next: (p) => { this.persona.set(p); this.cargando.update((n) => n - 1); },
        error: (e) => { this.error.set(mensajeError(e)); this.cargando.update((n) => n - 1); },
      });
    }
    this.cargando.update((n) => n + 1);
    this.perfilesService.mios().subscribe({
      next: (l) => { this.perfiles.set(l); this.cargando.update((n) => n - 1); },
      error: (e) => { this.error.set(mensajeError(e)); this.cargando.update((n) => n - 1); },
    });
  }
}

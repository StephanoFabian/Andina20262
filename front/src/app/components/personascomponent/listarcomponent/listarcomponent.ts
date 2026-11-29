import { Component, OnInit, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { filter, switchMap } from 'rxjs';
import { Persona } from '../../../models/Persona';
import { PersonaService } from '../../../services/personas.service';
import { RolService } from '../../../services/roles.service';
import { AuthService } from '../../../core/auth.service';
import { confirmar } from '../../compartido/confirmar-dialogo/confirmar-dialogo';
import { mensajeError } from '../../../services/errores';
import { EstadoVacio } from '../../compartido/estado-vacio/estado-vacio';
import { Encabezado } from '../../compartido/encabezado/encabezado';
@Component({
  selector: 'app-personas-listar',
  imports: [
    Encabezado,
    EstadoVacio,
    ReactiveFormsModule,
    RouterLink,
    MatTableModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
  ],
  templateUrl: './listarcomponent.html',
})
export class PersonaListarComponent implements OnInit {
  private readonly service = inject(PersonaService);
  private readonly rolService = inject(RolService);
  private readonly auth = inject(AuthService);
  private readonly dialog = inject(MatDialog);
  private readonly snack = inject(MatSnackBar);
  readonly dataSource = new MatTableDataSource<Persona>([]);
  readonly displayedColumns = [
    'idPersona',
    'nombre',
    'emailPersona',
    'fechaNacimientoPersona',
    'idRol',
    'estadoPersona',
    'acciones',
  ];
  readonly busqueda = new FormControl('', { nonNullable: true });
  readonly cargando = signal(false);
  readonly error = signal('');
  readonly total = signal(0);
  /** idTipoPersona → detalle del rol, para mostrar el nombre y no el número */
  readonly mapaRoles = signal<Record<number, string>>({});
  page = 0;
  size = 10;
  ngOnInit(): void {
    this.rolService.pagina(0, 100).subscribe({
      next: (p) => {
        const mapa: Record<number, string> = {};
        for (const r of p.content) {
          if (r.idTipoPersona != null) mapa[r.idTipoPersona] = r.detalle;
        }
        this.mapaRoles.set(mapa);
      },
    });
    this.cargar();
  }
  /** En el backend solo el ADMIN registra, edita y elimina personas */
  puedeEscribir(): boolean {
    return this.auth.roles().includes('ADMIN');
  }
  /** El reporte de cuentas por rol es solo para el ADMIN */
  puedeVerReportes(): boolean {
    return this.auth.roles().includes('ADMIN');
  }
  nombreRol(id: number | null | undefined): string {
    if (id == null) return '—';
    return this.mapaRoles()[id] ?? `Rol #${id}`;
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set('');
    this.service
      .pagina(this.page, this.size, this.busqueda.value.trim())
      .subscribe({
        next: (p) => {
          this.dataSource.data = p.content;
          this.total.set(p.totalElements);
          this.cargando.set(false);
          if (this.page > 0 && !p.content.length) {
            this.page--;
            this.cargar();
          }
        },
        error: (err) => {
          this.error.set(mensajeError(err));
          this.cargando.set(false);
        },
      });
  }
  buscar(): void {
    this.page = 0;
    this.cargar();
  }
  paginar(e: PageEvent): void {
    this.page = e.pageIndex;
    this.size = e.pageSize;
    this.cargar();
  }
  eliminar(dto: Persona): void {
    confirmar(this.dialog, {
      titulo: 'Eliminar registro',
      mensaje: '¿Eliminar la persona seleccionada?',
    })
      .pipe(
        filter(Boolean),
        switchMap(() => this.service.eliminar(dto)),
      )
      .subscribe({
        next: () => {
          this.snack.open('Registro eliminado', 'Cerrar', { duration: 3500 });
          this.cargar();
        },
        error: (err) => this.error.set(mensajeError(err)),
      });
  }
}

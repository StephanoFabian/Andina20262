import { ChangeDetectorRef, Component, OnInit, inject, signal } from '@angular/core';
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
import { AsignacionDTOList } from '../../../models/AsignacionDTOList';
import { Sasignacion } from '../../../services/sasignacion';
import { AuthService } from '../../../core/auth.service';
import { mensajeError } from '../../../services/errores';
import { Encabezado } from '../../compartido/encabezado/encabezado';
import { EstadoVacio } from '../../compartido/estado-vacio/estado-vacio';
import { confirmar } from '../../compartido/confirmar-dialogo/confirmar-dialogo';

@Component({
  selector: 'app-asiglistarcomponent',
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
  templateUrl: './asiglistarcomponent.html',
  styleUrl: './asiglistarcomponent.css',
})
export class Asiglistarcomponent implements OnInit {
  private readonly aS = inject(Sasignacion);
  private readonly auth = inject(AuthService);
  private readonly dialog = inject(MatDialog);
  private readonly snack = inject(MatSnackBar);
  private readonly cdr = inject(ChangeDetectorRef);

  displayedColumns: string[] = [
    'c1',
    'c2',
    'c3',
    'c4',
    'c5',
    'c6',
    'c7',
    'c8',
    'c9',
    'c10',
  ];
  dataSource = new MatTableDataSource<AsignacionDTOList>([]);

  readonly busqueda = new FormControl('', { nonNullable: true });
  readonly cargando = signal(false);
  readonly error = signal('');
  readonly total = signal(0);

  page = 0;
  size = 10;

  ngOnInit(): void {
    this.cargar();
  }

  puedeEscribir(): boolean {
    return ['ADMIN', 'ADMIN_ESCUELA', 'ESPECIALISTA', 'LOCAL'].some((rol) =>
      this.auth.roles().includes(rol)
    );
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set('');

    const filtro = this.busqueda.value.trim().toLowerCase();

    this.aS.getListAsignacion().subscribe({
      next: (data) => {
        const filtrados = filtro
          ? data.filter((item) =>
              [
                item.id_asignacion,
                item.id_aula,
                item.id_curso,
                item.modalidad,
                item.horassemanales,
                item.id_persona,
                item.id_periodo,
                item.id_colegio,
              ]
                .map((v) => String(v ?? '').toLowerCase())
                .some((texto) => texto.includes(filtro))
            )
          : data;

        this.total.set(filtrados.length);

        const inicio = this.page * this.size;
        this.dataSource.data = filtrados.slice(inicio, inicio + this.size);
        this.cargando.set(false);

        if (this.page > 0 && !this.dataSource.data.length) {
          this.page--;
          this.cargar();
          return;
        }

        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error.set(mensajeError(err));
        this.cargando.set(false);
        this.cdr.detectChanges();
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

  eliminarasignacion(asignacion: AsignacionDTOList): void {
    confirmar(this.dialog, {
      titulo: 'Eliminar registro',
      mensaje: '¿Eliminar el registro seleccionado?',
    })
      .pipe(
        filter(Boolean),
        switchMap(() => this.aS.deleteAsignacion(asignacion.id_asignacion))
      )
      .subscribe({
        next: () => {
          this.snack.open('Registro eliminado', 'Cerrar', { duration: 3500 });
          this.cargar();
        },
        error: (err) => {
          this.error.set(mensajeError(err));
          this.cdr.detectChanges();
        },
      });
  }
}

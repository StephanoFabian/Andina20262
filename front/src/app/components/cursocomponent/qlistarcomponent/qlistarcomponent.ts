import { ChangeDetectorRef, Component, inject, OnInit, signal } from '@angular/core';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import { CursoDTOList } from '../../../models/CursoDTOList';
import { Scurso } from '../../../services/scurso';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button'
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth.service';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { mensajeError } from '../../../services/errores';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Encabezado } from '../../compartido/encabezado/encabezado';
import { EstadoVacio } from '../../compartido/estado-vacio/estado-vacio';
import { confirmar } from '../../compartido/confirmar-dialogo/confirmar-dialogo';
import { filter, switchMap } from 'rxjs';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-qlistarcomponent',
  imports: [
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    RouterLink,
    Encabezado,
    EstadoVacio,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatPaginatorModule,
    MatProgressBarModule,
  ],
  templateUrl: './qlistarcomponent.html',
  styleUrl: './qlistarcomponent.css',
})
export class Qlistarcomponent implements OnInit {

  private readonly qService = inject(Scurso);
  private readonly auth = inject(AuthService);
  private readonly dialog = inject(MatDialog);
  private readonly snack = inject(MatSnackBar);
  private readonly cdr = inject(ChangeDetectorRef);

  displayedColumns: string[] = ['c1', 'c2', 'c3', 'c4', 'c5'];
  dataSource = new MatTableDataSource<CursoDTOList>([]);

  readonly busqueda = new FormControl('', { nonNullable: true });
  readonly cargando = signal(false);
  readonly total = signal(0);
  readonly error = signal('');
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

    const filtro = this.busqueda.value.trim();

    this.qService.lista().subscribe({
      next: (data) => {
        const filtrados = filtro
          ? data.filter((item) =>
              (item.nombre_curso ?? '').toLowerCase().includes(filtro.toLowerCase())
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
eliminarCurso(curso: CursoDTOList): void {
    confirmar(this.dialog, {
      titulo: 'Eliminar registro',
      mensaje: '¿Eliminar el registro seleccionado?',
    })
      .pipe(
        filter(Boolean),
        switchMap(() => this.qService.delete((curso as any).id))
      )
      .subscribe({
        next: () => {
          this.snack.open('Registro eliminado', 'Cerrar', { duration: 3500 });
          this.cargar();
        },
        error: (err) => {
          this.error.set(mensajeError ? mensajeError(err) : 'Ocurrió un error!!');
          console.log('Ocurrió un error!!', err);
          this.cdr.detectChanges();
        },
      });
  }
}

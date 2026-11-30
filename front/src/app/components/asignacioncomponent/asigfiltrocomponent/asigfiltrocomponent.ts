import { ChangeDetectorRef, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { AsignacionDTOList } from '../../../models/AsignacionDTOList';
import { Sasignacion } from '../../../services/sasignacion';
import { mensajeError } from '../../../services/errores';
import { Encabezado } from '../../compartido/encabezado/encabezado';
import { EstadoVacio } from '../../compartido/estado-vacio/estado-vacio';


import { mensajeCampo } from '../../compartido/validadores';

@Component({
  selector: 'app-asigfiltrocomponent',
  imports: [
    Encabezado,
    EstadoVacio,
    ReactiveFormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
  ],
  templateUrl: './asigfiltrocomponent.html',
  styleUrl: './asigfiltrocomponent.css',
})
export class Asigfiltrocomponent {
  private readonly aS = inject(Sasignacion);
  private readonly cdr = inject(ChangeDetectorRef);

  displayedColumns: string[] = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'];
  dataSource = new MatTableDataSource<AsignacionDTOList>([]);

  readonly rangoForm = new FormGroup({
    minimo: new FormControl<number | null>(null, [Validators.required, Validators.min(0)]),
    maximo: new FormControl<number | null>(null, [Validators.required, Validators.min(0)]),
  });

  readonly cargando = signal(false);
  readonly error = signal('');
  readonly mensaje = signal('');
  readonly total = signal(0);
  readonly busco = signal(false);

  private resultadosCompletos: AsignacionDTOList[] = [];
  page = 0;
  size = 10;

  buscarentreHoras(): void {
    const min = this.rangoForm.controls.minimo.value;
    const max = this.rangoForm.controls.maximo.value;

    this.busco.set(true);
    this.error.set('');
    this.mensaje.set('');

    if (min == null || max == null || Number.isNaN(Number(min)) || Number.isNaN(Number(max))) {
      this.rangoForm.markAllAsTouched();
      this.resultadosCompletos = [];
      this.dataSource.data = [];
      this.total.set(0);
      this.mensaje.set('Complete ambos campos');
      this.cdr.detectChanges();
      return;
    }

    const minNum = Number(min);
    const maxNum = Number(max);

    if (minNum > maxNum) {
      this.resultadosCompletos = [];
      this.dataSource.data = [];
      this.total.set(0);
      this.mensaje.set('El mínimo no puede ser mayor que el máximo');
      this.cdr.detectChanges();
      return;
    }

    this.cargando.set(true);
    this.page = 0;

    this.aS.GetRangoHoras(minNum, maxNum).subscribe({
      next: (data) => {
        this.resultadosCompletos = data ?? [];
        this.total.set(this.resultadosCompletos.length);
        this.actualizarPagina();
        this.mensaje.set(
          this.resultadosCompletos.length === 0
            ? 'No se encontraron registros de asignaciones!!'
            : ''
        );
        this.cargando.set(false);
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.resultadosCompletos = [];
        this.dataSource.data = [];
        this.total.set(0);
        this.error.set(mensajeError(err));
        this.cargando.set(false);
        this.cdr.detectChanges();
      },
    });
  }

  paginar(e: PageEvent): void {
    this.page = e.pageIndex;
    this.size = e.pageSize;
    this.actualizarPagina();
    this.cdr.detectChanges();
  }

  private actualizarPagina(): void {
    const inicio = this.page * this.size;
    this.dataSource.data = this.resultadosCompletos.slice(inicio, inicio + this.size);
  }

  errorCampo(campo: string): string {
    return mensajeCampo(this.rangoForm.get(campo)!);
  }
}

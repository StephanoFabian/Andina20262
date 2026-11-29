import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatSelectModule } from '@angular/material/select';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { CursoDTOList } from '../../../models/CursoDTOList';
import { Scurso } from '../../../services/scurso';
import { mensajeError } from '../../../services/errores';
import { Encabezado } from '../../compartido/encabezado/encabezado';
import { EstadoVacio } from '../../compartido/estado-vacio/estado-vacio';


@Component({
  selector: 'app-qareacomponent',
  imports: [
    Encabezado,
    EstadoVacio,
    MatSelectModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatProgressBarModule,
    FormsModule,
    RouterLink,
  ],
  templateUrl: './qareacomponent.html',
  styleUrl: './qareacomponent.css',
})
export class Qareacomponent {
  private readonly cS = inject(Scurso);

  displayedColumns: string[] = ['c1', 'c2', 'c3', 'c4'];
  dataSource = new MatTableDataSource<CursoDTOList>([]);

  areaSeleccionada = '';
  readonly cargando = signal(false);
  readonly mensaje = signal('');

  buscarporArea(): void {
    const area = this.areaSeleccionada.trim();
    if (!area) {
      this.dataSource.data = [];
      this.mensaje.set('Seleccione un área');
      return;
    }

    this.cargando.set(true);
    this.mensaje.set('');

    this.cS.getArea(area).subscribe({
      next: (data) => {
        this.dataSource.data = data;
        this.cargando.set(false);
        this.mensaje.set(
          data.length === 0 ? 'No se encontraron registros de cursos!!' : ''
        );
      },
      error: (err) => {
        this.dataSource.data = [];
        this.cargando.set(false);
        this.mensaje.set(mensajeError ? mensajeError(err) : 'Error al realizar la búsqueda');
      },
    });
  }
}

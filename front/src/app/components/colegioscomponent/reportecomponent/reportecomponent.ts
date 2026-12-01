import { DecimalPipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { IncidenciasPorColegio } from '../../../models/IncidenciasPorColegio';
import { ColegioService } from '../../../services/colegios.service';
import { GraficoPastel } from '../../compartido/grafico-pastel/grafico-pastel';
import {
  Consulta,
  SIN_CONSULTAR,
  ejecutarConsulta,
} from '../../compartido/consulta';
import { FechaPePipe } from '../../compartido/formato';
import {
  Barra,
  GraficoBarras,
} from '../../compartido/grafico-barras/grafico-barras';

/** Reporte: incidencias pendientes, resueltas y críticas por colegio */
@Component({
  selector: 'app-colegios-reporte',
  imports: [
    ReactiveFormsModule,
    MatTableModule,
    MatProgressBarModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    RouterLink,
    DecimalPipe,
    FechaPePipe,
    GraficoBarras,
    GraficoPastel,
  ],
  templateUrl: './reportecomponent.html',
})
export class ColegioReporteComponent implements OnInit {
  private readonly service = inject(ColegioService);

  protected readonly cargando = signal(0);
  protected readonly errorIncidencias = signal<string | null>(null);

  protected readonly incidencias =
    signal<Consulta<IncidenciasPorColegio>>(SIN_CONSULTAR);

  protected readonly busquedaDepartamento = new FormControl('', {
    nonNullable: true,
  });
  protected readonly filtroActivo = signal('');

  protected readonly columnasIncidencias = [
    'colegio',
    'departamento',
    'tipoZona',
    'totalIncidencias',
    'pendientes',
    'resueltas',
    'altaOCritica',
    'porcentajeResolucion',
    'ultimaIncidencia',
  ];

  protected readonly tituloPastel = computed(() => {
    const datos = this.incidencias().datos ?? [];
    const unico = datos.length === 1 ? datos[0] : undefined;
    if (unico) {
      return `Estado de incidencias — ${unico.colegio}`;
    }
    return 'Distribución de incidencias por colegio';
  });

  protected readonly datosPastel = computed<Barra[]>(() => {
    const datos = this.incidencias().datos ?? [];
    const unico = datos.length === 1 ? datos[0] : undefined;

    if (unico) {
      const otras = Math.max(
        0,
        unico.totalIncidencias - unico.pendientes - unico.resueltas,
      );
      return [
        { etiqueta: 'Pendientes', valor: unico.pendientes },
        { etiqueta: 'Resueltas', valor: unico.resueltas },
        ...(otras > 0 ? [{ etiqueta: 'Otros estados', valor: otras }] : []),
      ];
    }

    return datos.map((r) => ({
      etiqueta: r.colegio,
      valor: r.totalIncidencias,
    }));
  });

  ngOnInit(): void {
    this.cargar('');
  }

  protected filtrar(): void {
    const dep = this.busquedaDepartamento.value.trim();
    this.filtroActivo.set(dep);
    this.cargar(dep);
  }

  protected limpiar(): void {
    this.busquedaDepartamento.setValue('');
    this.filtroActivo.set('');
    this.cargar('');
  }

  private cargar(departamento: string): void {
    const avisoVacio = departamento
        ? `No se encontraron colegios que coincidan con "${departamento}".`
        : 'No hay colegios ni incidencias registradas.';

    ejecutarConsulta(
      this.service.reporteIncidenciasPorColegio(departamento),
      this.incidencias,
      this.cargando,
      this.errorIncidencias,
      avisoVacio,
    );
  }
}
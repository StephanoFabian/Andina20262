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
import { InfraestructuraPorDepartamento } from '../../../models/InfraestructuraPorDepartamento';
import { AulaService } from '../../../services/aulas.service';
import {
  Consulta,
  SIN_CONSULTAR,
  ejecutarConsulta,
} from '../../compartido/consulta';
import {
  Barra,
  GraficoBarras,
} from '../../compartido/grafico-barras/grafico-barras';

/** Reporte: colegios, aulas y capacidad instalada por departamento y tipo de zona */
@Component({
  selector: 'app-aulas-reporte',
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
    GraficoBarras,
  ],
  templateUrl: './reportecomponent.html',
})
export class AulaReporteComponent implements OnInit {
  private readonly service = inject(AulaService);

  protected readonly cargando = signal(0);
  protected readonly errorInfraestructura = signal<string | null>(null);

  protected readonly infraestructura =
    signal<Consulta<InfraestructuraPorDepartamento>>(SIN_CONSULTAR);

  protected readonly busquedaDepartamento = new FormControl('', {
    nonNullable: true,
  });
  protected readonly filtroActivo = signal('');

  protected readonly columnasInfraestructura = [
    'departamento',
    'tipoZona',
    'totalColegios',
    'totalAulas',
    'capacidadTotal',
    'promedioCapacidadPorAula',
    'porcentajeCapacidadNacional',
  ];

  protected readonly barrasCapacidad = computed<Barra[]>(() =>
    (this.infraestructura().datos ?? []).map((r) => ({
      etiqueta: `${r.departamento} (${r.tipoZona})`,
      valor: r.capacidadTotal,
    })),
  );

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
      ? `No hay colegios ni aulas registradas en "${departamento}".`
      : 'No hay colegios ni aulas registradas.';

    ejecutarConsulta(
      this.service.reporteInfraestructuraPorDepartamento(departamento),
      this.infraestructura,
      this.cargando,
      this.errorInfraestructura,
      avisoVacio,
    );
  }
}
import { DecimalPipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { RolCantidad } from '../../../models/RolCantidad';
import { RolService } from '../../../services/roles.service';
import {
  Consulta,
  SIN_CONSULTAR,
  ejecutarConsulta,
} from '../../compartido/consulta';
import {
  Barra,
  GraficoBarras,
} from '../../compartido/grafico-barras/grafico-barras';

/** Reporte: cuántas personas tiene cada rol y su porcentaje */
@Component({
  selector: 'app-roles-reporte',
  imports: [MatTableModule, MatProgressBarModule, MatButtonModule, RouterLink, DecimalPipe, GraficoBarras],
  templateUrl: './reportecomponent.html',
})
export class RolReporteComponent implements OnInit {
  private readonly service = inject(RolService);
  protected readonly cargando = signal(0);
  protected readonly error = signal<string | null>(null);
  protected readonly cantidad = signal<Consulta<RolCantidad>>(SIN_CONSULTAR);
  protected readonly columnas = ['rol', 'cantidad', 'porcentaje'];
  protected readonly barras = computed<Barra[]>(() =>
    (this.cantidad().datos ?? []).map((r) => ({ etiqueta: r.rol, valor: r.cantidad })),
  );
  ngOnInit(): void {
    ejecutarConsulta(
      this.service.reporteCantidadPersonas(),
      this.cantidad,
      this.cargando,
      this.error,
      'No hay roles registrados.',
    );
  }
}

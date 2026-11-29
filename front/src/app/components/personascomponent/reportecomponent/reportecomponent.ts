import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { CuentasPorRol } from '../../../models/CuentasPorRol';
import { PersonaService } from '../../../services/personas.service';
import {
  Consulta,
  SIN_CONSULTAR,
  ejecutarConsulta,
} from '../../compartido/consulta';
import {
  Barra,
  GraficoBarras,
} from '../../compartido/grafico-barras/grafico-barras';

/** Reporte (solo ADMIN): cuentas por rol, activas, inactivas y sin contraseña */
@Component({
  selector: 'app-personas-reporte',
  imports: [MatTableModule, MatProgressBarModule, MatButtonModule, RouterLink, GraficoBarras],
  templateUrl: './reportecomponent.html',
})
export class PersonaReporteComponent implements OnInit {
  private readonly service = inject(PersonaService);
  protected readonly cargando = signal(0);
  protected readonly error = signal<string | null>(null);
  protected readonly cuentas = signal<Consulta<CuentasPorRol>>(SIN_CONSULTAR);
  protected readonly columnas = ['rol', 'total', 'activos', 'inactivos', 'sinPassword'];
  protected readonly barras = computed<Barra[]>(() =>
    (this.cuentas().datos ?? []).map((r) => ({ etiqueta: r.rol, valor: r.total })),
  );
  ngOnInit(): void {
    ejecutarConsulta(
      this.service.reporteCuentasPorRol(),
      this.cuentas,
      this.cargando,
      this.error,
      'No hay personas registradas.',
    );
  }
}

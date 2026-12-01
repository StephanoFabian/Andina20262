import { DecimalPipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { PerfilAcademico } from '../../../models/PerfilAcademico';
import { PerfilAcademicoService } from '../../../services/perfiles-academicos.service';
import {
  Consulta,
  SIN_CONSULTAR,
  ejecutarConsulta,
} from '../../compartido/consulta';
import {
  Barra,
  GraficoBarras,
} from '../../compartido/grafico-barras/grafico-barras';

/** Reporte: perfiles con nota menor a un límite (por defecto 11 = desaprobados) para saber a quién apoyar */
@Component({
  selector: 'app-perfiles-academicos-reporte',
  imports: [
    ReactiveFormsModule,
    MatTableModule,
    MatProgressBarModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    RouterLink,
    DecimalPipe,
    GraficoBarras,
  ],
  templateUrl: './reportecomponent.html',
})
export class PerfilAcademicoReporteComponent implements OnInit {
  private readonly service = inject(PerfilAcademicoService);
  protected readonly cargando = signal(0);
  protected readonly error = signal<string | null>(null);
  protected readonly limite = new FormControl<number>(11, {
    nonNullable: true,
    validators: [Validators.required, Validators.min(0), Validators.max(20)],
  });
  protected readonly perfiles = signal<Consulta<PerfilAcademico>>(SIN_CONSULTAR);
  protected readonly columnas = ['idPerfilAcademico', 'detallePA', 'notasPA'];
  protected readonly barras = computed<Barra[]>(() =>
    (this.perfiles().datos ?? []).map((r) => ({ etiqueta: r.detallePA, valor: r.notasPA })),
  );
  ngOnInit(): void {
    this.consultar();
  }
  consultar(): void {
    if (this.limite.invalid) {
      this.limite.markAsTouched();
      return;
    }
    ejecutarConsulta(
      this.service.notaMenor(this.limite.value),
      this.perfiles,
      this.cargando,
      this.error,
      `Ningún perfil tiene nota menor a ${this.limite.value}.`,
    );
  }
}

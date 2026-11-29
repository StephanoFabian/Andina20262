import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';

import { AsignacionDTOInsert } from '../../../models/AsignacionDTOInsert';
import { AsignacionDTOList } from '../../../models/AsignacionDTOList';
import { Sasignacion } from '../../../services/sasignacion';

import { mensajeError } from '../../../services/errores';
import { mensajeCampo, noVacio } from '../../compartido/validadores';

@Component({
  selector: 'app-asigactualizarcomponent',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './asigactualizarcomponent.html',
  styleUrl: './asigactualizarcomponent.css',
})
export class Asigactualizarcomponent implements OnInit {
  private readonly aS = inject(Sasignacion);
  private readonly router = inject(Router);
  private readonly snack = inject(MatSnackBar);

  readonly id = input<string>();
  readonly edicion = computed(() => !!this.id());
  readonly guardando = signal(false);
  readonly cargando = signal(false);
  readonly cargaFallida = signal(false);
  readonly mensaje = signal('');

  readonly form = inject(FormBuilder).group({
    codigo: [{ value: '', disabled: true }],
    aula: [null as number | null, [Validators.required]],
    curso: [null as number | null, [Validators.required]],
    periodo: [null as number | null, [Validators.required]],
    persona: [null as number | null, [Validators.required]],
    modalidad: ['', [Validators.required, noVacio, Validators.maxLength(40)]],
    horas: [null as number | null, [Validators.required, Validators.min(1)]],
    colegio: [null as number | null, [Validators.required]],
  });

  ngOnInit(): void {
    const idNumero = Number(this.id());
    if (!this.id() || Number.isNaN(idNumero) || idNumero <= 0) {
      this.cargaFallida.set(true);
      this.mensaje.set('ID no válido');
      return;
    }

    this.cargando.set(true);
    this.aS.IdAsignacion(idNumero).subscribe({
      next: (data: AsignacionDTOList) => {
        this.form.patchValue({
          codigo: String(data.id_asignacion ?? idNumero),
          aula: data.id_aula ?? null,
          curso: data.id_curso ?? null,
          periodo: data.id_periodo ?? null,
          persona: data.id_persona ?? null,
          modalidad: String(data.modalidad ?? ''),
          horas: data.horassemanales ?? null,
          colegio: data.id_colegio ?? null,
        });
        this.cargando.set(false);
      },
      error: (err) => {
        this.cargando.set(false);
        this.cargaFallida.set(true);
        this.mensaje.set(mensajeError(err));
      },
    });
  }

  error(campo: string): string {
    return mensajeCampo(this.form.get(campo)!)!;
  }

  guardar(): void {
    if (this.guardando() || this.cargando() || this.cargaFallida()) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.mensaje.set('Por favor complete todos los campos correctos');
      return;
    }

    const v = this.form.getRawValue();
    const dto: AsignacionDTOInsert = {
      id_asignacion: Number(v.codigo || this.id()),
      id_aula: Number(v.aula),
      id_curso: Number(v.curso),
      id_periodo: Number(v.periodo),
      id_persona: Number(v.persona),
      modalidad: String(v.modalidad ?? '').trim(),
      horassemanales: Number(v.horas),
      id_colegio: Number(v.colegio),
    };

    this.guardando.set(true);
    this.mensaje.set('');

    this.aS.updateAsignacion(dto).subscribe({
      next: () => {
        this.snack.open('Asignado actualizada correctamente', 'Cerrar', {
          duration: 3500,
        });
        void this.router.navigate(['/asignacion/listar']);
      },
      error: (err) => {
        this.guardando.set(false);
        this.mensaje.set(mensajeError(err));
      },
    });
  }
}

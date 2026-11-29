import { Component, computed, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';

import { AsignacionDTOInsert } from '../../../models/AsignacionDTOInsert';
import { Sasignacion } from '../../../services/sasignacion';

import { mensajeError } from '../../../services/errores';
import { mensajeCampo, noVacio } from '../../compartido/validadores';

@Component({
  selector: 'app-asiginsertarcomponent',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './asiginsertarcomponent.html',
  styleUrl: './asiginsertarcomponent.css',
})
export class Asiginsertarcomponent {
  private readonly aS = inject(Sasignacion);
  private readonly router = inject(Router);
  private readonly snack = inject(MatSnackBar);

  readonly id = input<string>();
  readonly edicion = computed(() => !!this.id());
  readonly guardando = signal(false);
  readonly mensaje = signal('');

  readonly form = inject(FormBuilder).group({
    aula: [null as number | null, [Validators.required]],
    curso: [null as number | null, [Validators.required]],
    periodo: [null as number | null, [Validators.required]],
    persona: [null as number | null, [Validators.required]],
    modalidad: ['', [Validators.required, noVacio, Validators.maxLength(40)]],
    horas: [null as number | null, [Validators.required, Validators.min(1)]],
    colegio: [null as number | null, [Validators.required]],
  });

  error(campo: string): string {
    return mensajeCampo(this.form.get(campo)!)!;
  }

  guardar(): void {
    if (this.guardando()) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.mensaje.set('Por favor complete todos los campos correctos');
      return;
    }

    const v = this.form.getRawValue();
    const dto: AsignacionDTOInsert = {
      id_asignacion: this.edicion() ? Number(this.id()) : 0,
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

    this.aS.insertAsignacion(dto).subscribe({
      next: () => {
        this.snack.open('Asignacion registrada', 'Cerrar', { duration: 3500 });
        void this.router.navigate(['/asignacion/listar']);
      },
      error: (err) => {
        this.guardando.set(false);
        this.mensaje.set(mensajeError(err));
      },
    });
  }
}

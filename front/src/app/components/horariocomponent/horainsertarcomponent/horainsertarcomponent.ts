import { Component, computed, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTimepickerModule } from '@angular/material/timepicker';
import { MatSnackBar } from '@angular/material/snack-bar';

import { HorarioInsertDTO } from '../../../models/HorarioInsertDTO';
import { Shorario } from '../../../services/shorario';

import { mensajeError } from '../../../services/errores';
import { mensajeCampo, noVacio } from '../../compartido/validadores';

@Component({
  selector: 'app-horainsertarcomponent',
  providers: [provideNativeDateAdapter()],
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTimepickerModule,
  ],
  templateUrl: './horainsertarcomponent.html',
  styleUrl: './horainsertarcomponent.css',
})
export class Horainsertarcomponent {
  private readonly sH = inject(Shorario);
  private readonly router = inject(Router);
  private readonly snack = inject(MatSnackBar);

  readonly id = input<string>();
  readonly edicion = computed(() => !!this.id());
  readonly guardando = signal(false);
  readonly mensaje = signal('');

  readonly form = inject(FormBuilder).group({
    dia: ['', [Validators.required, noVacio, Validators.maxLength(30)]],
    inicio: [null as unknown, [Validators.required]],
    fin: [null as unknown, [Validators.required]],
    asignacion: [null as number | null, [Validators.required]],
  });

  error(campo: string): string {
    return mensajeCampo(this.form.get(campo)!)!;
  }

  guardar(): void {
    if (this.guardando()) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.mensaje.set('Por favor complete todos los campos correctamente.');
      return;
    }

    const v = this.form.getRawValue();
    const dto: HorarioInsertDTO = {
      id_horario: this.edicion() ? Number(this.id()) : 0,
      diaSemana: String(v.dia ?? '').trim(),
      horaInicio: this.formatearHora24h(v.inicio),
      horaFin: this.formatearHora24h(v.fin),
      idAsignacion: Number(v.asignacion),
    };

    this.guardando.set(true);
    this.mensaje.set('');

    this.sH.insertHorario(dto).subscribe({
      next: () => {
        this.snack.open('Horario registrado', 'Cerrar', { duration: 3500 });
        void this.router.navigate(['/horario/listar']);
      },
      error: (err) => {
        this.guardando.set(false);
        this.mensaje.set(mensajeError(err));
      },
    });
  }

  private formatearHora24h(valor: unknown): string {
    if (!valor) {
      return '';
    }

    if (valor instanceof Date && !isNaN(valor.getTime())) {
      const horas = String(valor.getHours()).padStart(2, '0');
      const minutos = String(valor.getMinutes()).padStart(2, '0');
      return `${horas}:${minutos}`;
    }

    const texto = String(valor).trim();

    const match24h = texto.match(/^(\d{1,2}):(\d{2})(?::\d{2})?$/);
    if (match24h) {
      return `${match24h[1].padStart(2, '0')}:${match24h[2]}`;
    }

    const match12h = texto.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    if (match12h) {
      let horas = Number(match12h[1]);
      const minutos = match12h[2];
      const periodo = match12h[3].toUpperCase();

      if (periodo === 'PM' && horas < 12) {
        horas += 12;
      } else if (periodo === 'AM' && horas === 12) {
        horas = 0;
      }

      return `${String(horas).padStart(2, '0')}:${minutos}`;
    }

    return texto;
  }
}

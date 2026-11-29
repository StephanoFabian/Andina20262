import { ChangeDetectorRef, Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { Scurso } from '../../../services/scurso';
import { Router, RouterLink } from '@angular/router';
import { CursoDTOInsert } from '../../../models/CursoDTOInsert';
import { MatSnackBar } from '@angular/material/snack-bar';
import { mensajeCampo, noVacio } from '../../compartido/validadores';
import { mensajeError } from '../../../services/errores';

@Component({
  selector: 'app-qactualizarcomponent',
  providers: [provideNativeDateAdapter()],
  imports: [
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatCheckboxModule,
    RouterLink,
  ],
  templateUrl: './qactualizarcomponent.html',
  styleUrl: './qactualizarcomponent.css',
})
export class Qactualizarcomponent implements OnInit {
  private readonly cS = inject(Scurso);
  private readonly router = inject(Router);
  private readonly snack = inject(MatSnackBar);

  readonly id = input<string>();
  readonly edicion = computed(() => !!this.id());
  readonly guardando = signal(false);
  readonly cargando = signal(false);
  readonly cargaFallida = signal(false);
  readonly mensaje = signal('');

  readonly form = inject(FormBuilder).group({
    // Solo se muestra (readonly en el html): es el id del curso
    codigo: [{ value: null as number | null, disabled: true }],
    nombre: ['', [Validators.required, noVacio, Validators.maxLength(50)]],
    descripcion: ['', [Validators.required, noVacio, Validators.maxLength(150)]],
    area: ['', [Validators.required, noVacio, Validators.maxLength(50)]],
  });

  ngOnInit(): void {
    const idNumero = Number(this.id());
    if (!this.id() || Number.isNaN(idNumero) || idNumero <= 0) {
      this.cargaFallida.set(true);
      this.mensaje.set('ID no válido');
      return;
    }

    this.cargando.set(true);
    this.cS.listid(idNumero).subscribe({
      next: (data) => {
        this.form.patchValue({
          codigo: idNumero,
          nombre: data.nombre_curso ?? '',
          descripcion: (data as any).descripcion ?? '',
          area: data.area ?? '',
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
      return;
    }

    const v = this.form.getRawValue();
    const dto: CursoDTOInsert = {
      id_curso: Number(this.id()),
      nombre_curso: (v.nombre ?? '').trim(),
      descripcion: (v.descripcion ?? '').trim(),
      area: (v.area ?? '').trim(),
    };

    this.guardando.set(true);
    this.mensaje.set('');

    this.cS.updateCurso(dto).subscribe({
      next: () => {
        this.snack.open('Registro guardado', 'Cerrar', { duration: 3500 });
        void this.router.navigate(['/curso']);
      },
      error: (err) => {
        this.guardando.set(false);
        this.mensaje.set(mensajeError(err));
      },
    });
  }
}

import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Scurso } from '../../../services/scurso';
import { CursoDTOInsert } from '../../../models/CursoDTOInsert';
import { Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { mensajeCampo, noVacio } from '../../compartido/validadores';
import { mensajeError } from '../../../services/errores';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-qinsertarcomponent',
  providers: [provideNativeDateAdapter()],
  imports: [ReactiveFormsModule, RouterLink, MatFormFieldModule, MatInputModule, MatButtonModule,],
  templateUrl: './qinsertarcomponent.html',
  styleUrl: './qinsertarcomponent.css',
})
export class Qinsertarcomponent implements OnInit {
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
    nombre: ['', [Validators.required, noVacio, Validators.maxLength(50)]],
    descripcion: ['', [Validators.required, noVacio, Validators.maxLength(150)]],
    area: ['', [Validators.required, noVacio, Validators.maxLength(50)]],
  });

  ngOnInit(): void {
    if (this.edicion()) {
      this.cargando.set(true);
      this.cS.listid(Number(this.id())).subscribe({
        next: (dto) => {
          this.form.patchValue({
            nombre: dto.nombre_curso ?? '',
            area: dto.area ?? '',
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
  }

  error(campo: string): string {
    return mensajeCampo(this.form.get(campo)!)!;
  }

  guardar(): void {
    if (this.guardando() || this.cargando() || this.cargaFallida()) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.mensaje.set('Por favor complete todos los campos correctamente.');
      return;
    }

    const v = this.form.getRawValue();
    const dto: CursoDTOInsert = {
      id_curso: this.edicion() ? Number(this.id()) : 0,
      nombre_curso: (v.nombre ?? '').trim(),
      descripcion: (v.descripcion ?? '').trim(),
      area: (v.area ?? '').trim(),
    };

    this.guardando.set(true);
    this.mensaje.set('');

    const peticion = this.edicion()
      ? this.cS.updateCurso(dto)
      : this.cS.insertCurso(dto);

    peticion.subscribe({
      next: () => {
        this.snack.open('Registro guardado', 'Cerrar', { duration: 3500 });
        void this.router.navigate(['/cursos']);
      },
      error: (err) => {
        this.guardando.set(false);
        this.mensaje.set(mensajeError(err));
      },
    });
  }
}

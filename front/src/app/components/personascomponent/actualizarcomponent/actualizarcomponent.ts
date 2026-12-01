import {
  Component,
  OnInit,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Persona } from '../../../models/Persona';
import { Rol } from '../../../models/Rol';
import { PersonaService } from '../../../services/personas.service';
import { RolService } from '../../../services/roles.service';
import {
  correo,
  fechaPasada,
  mensajeCampo,
  noVacio,
} from '../../compartido/validadores';
import { mensajeError } from '../../../services/errores';

@Component({
  selector: 'app-personas-actualizar',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './actualizarcomponent.html',
})
export class PersonaActualizarComponent implements OnInit {
  private readonly service = inject(PersonaService);
  private readonly rolService = inject(RolService);
  private readonly router = inject(Router);
  private readonly snack = inject(MatSnackBar);
  readonly id = input<string>();
  readonly edicion = computed(() => !!this.id());
  readonly guardando = signal(false);
  readonly cargando = signal(false);
  readonly cargaFallida = signal(false);
  readonly mensaje = signal('');
  readonly roles = signal<Rol[]>([]);

  readonly form = inject(FormBuilder).group({
    nombresPersona: ['', [Validators.required, noVacio, Validators.maxLength(150)]],
    apellidosPersona: ['', [Validators.required, noVacio, Validators.maxLength(150)]],
    fechaNacimientoPersona: ['', [Validators.required, fechaPasada]],
    emailPersona: ['', [Validators.required, correo, Validators.maxLength(150)]],
    estadoPersona: ['ACTIVO', [Validators.required]],
    idRol: [null as number | null, [Validators.required]],
    // Obligatoria al registrar; al editar, vacía = se conserva la anterior
    passwordPersona: ['', [Validators.minLength(8), Validators.maxLength(100)]],
  });
  ngOnInit(): void {
    this.rolService.pagina(0, 100).subscribe({
      next: (p) => this.roles.set(p.content),
    });
    if (!this.edicion()) {
      this.form.controls.passwordPersona.addValidators(Validators.required);
      this.form.controls.passwordPersona.updateValueAndValidity();
    }
    if (this.edicion()) {
      this.cargando.set(true);
      this.service.listId(Number(this.id())).subscribe({
        next: (dto) => {
          this.form.patchValue({ ...dto, passwordPersona: '' });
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
    return mensajeCampo(this.form.get(campo)!);
  }
  guardar(): void {
    if (this.guardando() || this.cargando() || this.cargaFallida()) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const dto: Persona = {
      idPersona: this.edicion() ? Number(this.id()) : undefined,
      nombresPersona: (v.nombresPersona ?? '').trim(),
      apellidosPersona: (v.apellidosPersona ?? '').trim(),
      fechaNacimientoPersona: v.fechaNacimientoPersona ?? '',
      emailPersona: (v.emailPersona ?? '').trim(),
      estadoPersona: (v.estadoPersona ?? '').trim(),
      idRol: Number(v.idRol),
      passwordPersona: v.passwordPersona ?? '',
    };
    this.guardando.set(true);
    this.mensaje.set('');
    const peticion = this.edicion()
      ? this.service.actualizar(dto)
      : this.service.insertar(dto);
    peticion.subscribe({
      next: () => {
        this.snack.open('Registro guardado', 'Cerrar', { duration: 3500 });
        void this.router.navigate(['/personas']);
      },
      error: (err) => {
        this.guardando.set(false);
        this.mensaje.set(mensajeError(err));
      },
    });
  }
}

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
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PerfilAcademico } from '../../../models/PerfilAcademico';
import { PerfilAcademicoService } from '../../../services/perfiles-academicos.service';
import { Persona } from '../../../models/Persona';
import { PersonaService } from '../../../services/personas.service';
import { digitos, mensajeCampo, noVacio } from '../../compartido/validadores';
import { mensajeError } from '../../../services/errores';

@Component({
  selector: 'app-perfiles-academicos-actualizar',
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
export class PerfilAcademicoActualizarComponent implements OnInit {
  private readonly service = inject(PerfilAcademicoService);
  private readonly personaService = inject(PersonaService);
  readonly personas = signal<Persona[]>([]);
  private readonly router = inject(Router);
  private readonly snack = inject(MatSnackBar);
  readonly id = input<string>();
  readonly edicion = computed(() => !!this.id());
  readonly guardando = signal(false);
  readonly cargando = signal(false);
  readonly cargaFallida = signal(false);
  readonly mensaje = signal('');

  readonly form = inject(FormBuilder).group({
    detallePA: ['', [Validators.required, noVacio, Validators.maxLength(100)]],
    // Notas de 0 a 20 (se aprueba con 11)
    idPersona: [null as number | null, [Validators.required]],
    notasPA: [
      null as number | null,
      [Validators.required, Validators.min(0), Validators.max(20), digitos(2, 2)],
    ],
  });
  ngOnInit(): void {
    this.personaService.pagina(0, 100).subscribe({
      next: (p) => this.personas.set(p.content),
    });
    if (this.edicion()) {
      this.cargando.set(true);
      this.service.listId(Number(this.id())).subscribe({
        next: (dto) => {
          this.form.patchValue(dto);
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

  /** Buscador dentro del combo: consulta al servidor por nombre, apellido o correo */
  private temporizadorPersona?: ReturnType<typeof setTimeout>;
  buscarPersona(texto: string): void {
    clearTimeout(this.temporizadorPersona);
    this.temporizadorPersona = setTimeout(() => {
      const elegido = this.form.controls.idPersona.value;
      const actual = this.personas().find((x) => x.idPersona === elegido);
      this.personaService.pagina(0, 50, texto.trim()).subscribe({
        next: (p) => this.personas.set(actual && !p.content.some((x) => x.idPersona === elegido) ? [actual, ...p.content] : p.content),
      });
    }, 250);
  }

  nombre(p: Persona): string {
    return `${p.nombresPersona} ${p.apellidosPersona}`.trim() || `Persona #${p.idPersona}`;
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
    const dto: PerfilAcademico = {
      idPerfilAcademico: this.edicion() ? Number(this.id()) : undefined,
      detallePA: (v.detallePA ?? '').trim(),
      notasPA: Number(v.notasPA),
      idPersona: Number(v.idPersona),
    };
    this.guardando.set(true);
    this.mensaje.set('');
    const peticion = this.edicion()
      ? this.service.actualizar(dto)
      : this.service.insertar(dto);
    peticion.subscribe({
      next: () => {
        this.snack.open('Registro guardado', 'Cerrar', { duration: 3500 });
        void this.router.navigate(['/perfiles-academicos']);
      },
      error: (err) => {
        this.guardando.set(false);
        this.mensaje.set(mensajeError(err));
      },
    });
  }
}

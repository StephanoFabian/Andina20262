import { Component, OnInit, inject, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { HorarioListDTO } from '../../../models/HorarioListDTO';
import { Shorario } from '../../../services/shorario';
import { AuthService } from '../../../core/auth.service';
import { mensajeError } from '../../../services/errores';
import { Encabezado } from '../../compartido/encabezado/encabezado';
import { EstadoVacio } from '../../compartido/estado-vacio/estado-vacio';
import { PersonaService } from '../../../services/personas.service';
import { Persona } from '../../../models/Persona';

interface GrupoHorarioDia {
  dia: string;
  items: HorarioListDTO[];
}

@Component({
  selector: 'app-horariopersonacomponent',
  imports: [
    Encabezado,
    EstadoVacio,
    MatCardModule,
    MatIconModule,
    MatProgressBarModule,
  ],
  templateUrl: './horariopersonacomponent.html',
  styleUrl: './horariopersonacomponent.css',
})
export class Horariopersonacomponent implements OnInit {
  private readonly sH = inject(Shorario);
  private readonly personaService = inject(PersonaService);
  private readonly auth = inject(AuthService);

  private readonly ordenDias: Record<string, number> = {
    lunes: 1,
    martes: 2,
    miercoles: 3,
    jueves: 4,
    viernes: 5,
    sabado: 6,
    domingo: 7,
  };

  readonly dataSource = signal<HorarioListDTO[]>([]);
  readonly horariosPorDia = signal<GrupoHorarioDia[]>([]);
  readonly cargando = signal(false);
  readonly error = signal('');

  ngOnInit(): void {
    this.cargarHorarioActual();
  }

  cargarHorarioActual(): void {
    this.cargando.set(true);
    this.error.set('');

    if (!this.auth.valid()) {
      this.cargando.set(false);
      this.error.set('La sesión no es válida o ha expirado.');
      return;
    }

    const sub = this.auth.claims()?.sub?.trim() ?? '';
    if (!sub) {
      this.cargando.set(false);
      this.error.set('No se encontró el usuario en el token de sesión.');
      return;
    }

    this.personaService.pagina(0, 10, sub).subscribe({
      next: (res: any) => {
        const lista: Persona[] = Array.isArray(res) ? res : (res?.content ?? []);
        const persona =
          lista.find(
            (p) => p.emailPersona?.trim().toLowerCase() === sub.toLowerCase()
          ) ?? lista[0];

        const idPersona = Number(persona?.idPersona);
        if (!idPersona || Number.isNaN(idPersona)) {
          this.cargando.set(false);
          this.error.set('No se encontró el registro de persona para el usuario actual.');
          return;
        }

        this.consultarHorarios(idPersona);
      },
      error: (err) => {
        this.cargando.set(false);
        this.error.set(mensajeError(err));
      },
    });
  }

  private consultarHorarios(idPersona: number): void {
    this.sH.getHorarioPersona(idPersona).subscribe({
      next: (data) => {
        this.dataSource.set(data);
        this.horariosPorDia.set(this.agruparPorDia(data));
        this.cargando.set(false);
      },
      error: (err) => {
        this.cargando.set(false);
        this.horariosPorDia.set([]);
        this.error.set(mensajeError(err));
      },
    });
  }

  private normalizarDia(dia: string): string {
    return dia
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  private agruparPorDia(horarios: HorarioListDTO[]): GrupoHorarioDia[] {
    const mapa = new Map<string, HorarioListDTO[]>();

    for (const horario of horarios) {
      const dia = String(horario.diaSemana || 'Sin día').trim();
      const lista = mapa.get(dia) ?? [];
      lista.push(horario);
      mapa.set(dia, lista);
    }

    return Array.from(mapa.entries())
      .map(([dia, items]) => ({
        dia,
        items: [...items].sort((a, b) =>
          String(a.horaInicio).localeCompare(String(b.horaInicio))
        ),
      }))
      .sort(
        (a, b) =>
          (this.ordenDias[this.normalizarDia(a.dia)] ?? 99) -
          (this.ordenDias[this.normalizarDia(b.dia)] ?? 99)
      );
  }
}

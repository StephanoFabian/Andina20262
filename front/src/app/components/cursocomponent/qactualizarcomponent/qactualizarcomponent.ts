<section class="page narrow">
  <a class="back-link" routerLink="/curso/listar">← Volver a cursos</a>
  <h1>Formulario de Actualización de Curso</h1>

  <div class="panel form-panel">
    @if (mensaje()) {
      <p class="notice error" role="alert">{{ mensaje() }}</p>
    }

    <form class="form-grid" [formGroup]="form" (ngSubmit)="guardar()">
      <mat-form-field appearance="outline">
        <mat-label>Código</mat-label>
        <input
          matInput
          type="number"
          formControlName="codigo"
          readonly
        />
      </mat-form-field>

      <mat-form-field appearance="outline">
        <mat-label>Nombre del Curso</mat-label>
        <input
          matInput
          formControlName="nombre"
          placeholder="Aritmetica"
          maxlength="50"
        />
        <mat-error>{{ error('nombre') }}</mat-error>
      </mat-form-field>

      <mat-form-field appearance="outline">
        <mat-label>Descripción</mat-label>
        <textarea
          matInput
          formControlName="descripcion"
          placeholder="Descubre operaciones..."
          maxlength="150"
        ></textarea>
        <mat-error>{{ error('descripcion') }}</mat-error>
      </mat-form-field>

      <mat-form-field appearance="outline">
        <mat-label>Area</mat-label>
        <input
          matInput
          formControlName="area"
          placeholder="Matemáticas"
          maxlength="50"
        />
        <mat-error>{{ error('area') }}</mat-error>
      </mat-form-field>

      <div class="form-actions full-width">
        <button
          mat-flat-button
          type="submit"
          [disabled]="guardando() || cargando() || cargaFallida()"
        >
          Guardar
        </button>
        <a mat-stroked-button routerLink="/curso/listar">Cancelar</a>
      </div>
    </form>
  </div>
</section>

import { formatNumber } from '@angular/common';
import { Component, computed, inject, input, LOCALE_ID } from '@angular/core';
import { Barra } from '../grafico-barras/grafico-barras';
import { GRIS_OTROS, VERDES_ANDINA } from '../paleta-andina';

/**
 * Gráfico de pastel (dona) para ver cómo se reparte un total entre categorías.
 * Recibe los mismos datos que app-grafico-barras ({ etiqueta, valor }).
 * - Hasta 6 porciones con los verdes Andina; si hay más, el resto se junta en «Otros» (gris).
 * - La leyenda escribe valor y porcentaje: nada depende solo del color.
 * - Es un complemento visual: se oculta a lectores de pantalla porque la tabla del
 *   reporte tiene los mismos datos.
 */
@Component({
  selector: 'app-grafico-pastel',
  template: `
    <figure class="grafico">
      <figcaption class="titulo">{{ titulo() }}</figcaption>
      @if (total() > 0) {
        <div class="cuerpo" aria-hidden="true">
          <svg viewBox="0 0 120 120" class="dona">
            @for (p of porciones(); track $index) {
              @if (p.completa) {
                <circle cx="60" cy="60" r="50" [attr.fill]="p.color" />
              } @else {
                <path [attr.d]="p.d" [attr.fill]="p.color">
                  <title>{{ p.etiqueta }}: {{ p.texto }} ({{ p.porcentaje }})</title>
                </path>
              }
            }
            <circle cx="60" cy="60" r="30" class="hueco" />
            <text x="60" y="58" class="total">{{ totalTexto() }}</text>
            <text x="60" y="72" class="total-etiqueta">total</text>
          </svg>
          <ul class="leyenda">
            @for (p of porciones(); track $index) {
              <li>
                <span class="muestra" [style.background-color]="p.color"></span>
                <span class="etiqueta" [title]="p.etiqueta">{{ p.etiqueta }}</span>
                <span class="valor">{{ p.texto }} · {{ p.porcentaje }}</span>
              </li>
            }
          </ul>
        </div>
      } @else {
        <p class="aviso">No hay valores para graficar.</p>
      }
    </figure>
  `,
  styles: `
    .grafico {
      margin: 0 0 var(--espacio-3);
      padding: var(--espacio-2);
      background-color: var(--andina-superficie);
      border: 1px solid var(--andina-borde);
      border-radius: 8px;
    }
    .titulo {
      margin-bottom: var(--espacio-2);
      font-weight: 500;
      color: var(--andina-texto);
    }
    .aviso {
      margin: 0;
      font-size: 0.875rem;
      color: var(--andina-texto-secundario);
    }
    .cuerpo {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--espacio-3);
    }
    .dona {
      width: 180px;
      height: 180px;
      flex: none;
    }
    .dona path {
      stroke: var(--andina-superficie);
      stroke-width: 1;
      transition: opacity 120ms ease;
    }
    .dona path:hover {
      opacity: 0.8;
    }
    .hueco {
      fill: var(--andina-superficie);
    }
    .total {
      text-anchor: middle;
      font-size: 16px;
      font-weight: 600;
      fill: var(--andina-texto);
    }
    .total-etiqueta {
      text-anchor: middle;
      font-size: 9px;
      fill: var(--andina-texto-secundario);
    }
    .leyenda {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      gap: var(--espacio-1);
      min-width: 200px;
      flex: 1;
      font-size: 0.875rem;
    }
    .leyenda li {
      display: grid;
      grid-template-columns: 12px minmax(0, 1fr) auto;
      align-items: center;
      gap: var(--espacio-1);
    }
    .muestra {
      width: 12px;
      height: 12px;
      border-radius: 3px;
    }
    .etiqueta {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      color: var(--andina-texto);
    }
    .valor {
      color: var(--andina-texto-secundario);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
  `,
})
export class GraficoPastel {
  private readonly locale = inject(LOCALE_ID);

  readonly titulo = input.required<string>();
  readonly datos = input.required<Barra[]>();
  readonly digitos = input('1.0-0');
  /** Más porciones dejan de distinguirse: el resto se agrupa en «Otros» */
  readonly limite = input(6);

  /** Solo valores positivos, ordenados de mayor a menor, con «Otros» al final */
  private readonly agrupados = computed(() => {
    const positivos = this.datos()
      .filter((b) => (b.valor ?? 0) > 0)
      .map((b) => ({ etiqueta: b.etiqueta, valor: b.valor as number }))
      .sort((a, b) => b.valor - a.valor);
    if (positivos.length <= this.limite()) return positivos;
    const visibles = positivos.slice(0, this.limite() - 1);
    const resto = positivos
      .slice(this.limite() - 1)
      .reduce((s, b) => s + b.valor, 0);
    return [...visibles, { etiqueta: 'Otros', valor: resto, otros: true }];
  });

  protected readonly total = computed(() =>
    this.agrupados().reduce((s, b) => s + b.valor, 0),
  );

  protected readonly totalTexto = computed(() =>
    formatNumber(this.total(), this.locale, this.digitos()),
  );

  protected readonly porciones = computed(() => {
    const total = this.total();
    let angulo = -Math.PI / 2; // empieza arriba
    return this.agrupados().map((b, i) => {
      const fraccion = total > 0 ? b.valor / total : 0;
      const inicio = angulo;
      const fin = angulo + fraccion * 2 * Math.PI;
      angulo = fin;
      const punto = (a: number) =>
        `${(60 + 50 * Math.cos(a)).toFixed(3)} ${(60 + 50 * Math.sin(a)).toFixed(3)}`;
      const grande = fin - inicio > Math.PI ? 1 : 0;
      return {
        etiqueta: b.etiqueta,
        color:
          'otros' in b ? GRIS_OTROS : VERDES_ANDINA[i % VERDES_ANDINA.length],
        completa: fraccion >= 0.9999,
        d: `M 60 60 L ${punto(inicio)} A 50 50 0 ${grande} 1 ${punto(fin)} Z`,
        texto: formatNumber(b.valor, this.locale, this.digitos()),
        porcentaje:
          formatNumber(fraccion * 100, this.locale, '1.0-1') + ' %',
      };
    });
  });
}

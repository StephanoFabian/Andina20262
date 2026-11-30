import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MaterialDTO } from '../../../models/material';
import { Materialservice } from '../../../services/materialservice';
import { mensajeError } from '../../../services/errores';

type Vista = 'pdf' | 'imagen' | 'youtube' | 'video' | 'web' | 'ejemplo' | 'ninguno';

/**
 * Visor de un material dentro de Andina (/materiales/ver/:id, se abre en otra pestaña).
 * Incrusta PDF, imagen, video o YouTube; si el enlace es de los datos de ejemplo
 * (dominios example.*) lo avisa en vez de mandar a una página que no existe.
 */
@Component({
  selector: 'app-material-ver',
  imports: [RouterLink, MatButtonModule, MatIconModule, MatProgressBarModule],
  template: `
    <section class="page">
      <a class="back-link" routerLink="/materiales">← Volver a materiales</a>
      @if (cargando()) { <mat-progress-bar mode="indeterminate" /> }
      @if (error()) { <div class="notice error" role="alert">{{ error() }}</div> }
      @if (material(); as m) {
        <h1>{{ m.titulo }}</h1>
        <div class="panel ver-datos">
          <p class="nota">
            {{ m.tipo || 'Material' }} · Publicado: {{ m.fechaPublicacion || '—' }}
            @if (m.nombreAutor) { · Autor: {{ m.nombreAutor }} {{ m.apellidosAutor || '' }} }
          </p>
          @if (m.descripcion) { <p>{{ m.descripcion }}</p> }
          @if (m.urlArchivo && vista() !== 'ejemplo') {
            <a mat-stroked-button [href]="m.urlArchivo" target="_blank" rel="noopener noreferrer"
              ><mat-icon aria-hidden="true">open_in_new</mat-icon>Abrir el original</a>
          }
        </div>
        <div class="panel ver-archivo">
          @switch (vista()) {
            @case ('pdf') { <iframe [src]="seguro()" title="Vista del documento" class="ver-marco"></iframe> }
            @case ('web') { <iframe [src]="seguro()" title="Vista del enlace" class="ver-marco"></iframe>
              <p class="nota">Si la página no se muestra aquí (algunos sitios lo bloquean), usa «Abrir el original».</p> }
            @case ('youtube') { <iframe [src]="seguro()" title="Video" class="ver-marco ver-video" allowfullscreen></iframe> }
            @case ('video') { <video [src]="m.urlArchivo" controls class="ver-marco ver-video"></video> }
            @case ('imagen') { <img [src]="m.urlArchivo" [alt]="m.titulo" class="ver-imagen" /> }
            @case ('ejemplo') {
              <div class="ver-aviso">
                <mat-icon aria-hidden="true">info</mat-icon>
                <div>
                  <b>Este material es de los datos de demostración.</b>
                  <p>Su enlace (<code>{{ m.urlArchivo }}</code>) es ficticio, por eso no se puede abrir.
                  Edita el material y pon el enlace real del archivo (PDF, video o página) para verlo aquí.</p>
                </div>
              </div>
            }
            @default { <p class="nota">Este material no tiene archivo enlazado.</p> }
          }
        </div>
      }
    </section>
  `,
  styles: `
    .ver-datos, .ver-archivo { margin-bottom: 16px; }
    .ver-marco { width: 100%; height: 75vh; border: 1px solid var(--andina-borde, #e4e9e4); border-radius: 8px; background: #fff; }
    .ver-video { height: auto; aspect-ratio: 16 / 9; }
    .ver-imagen { max-width: 100%; border-radius: 8px; }
    .ver-aviso { display: flex; gap: 12px; align-items: flex-start; }
    .ver-aviso p { margin: 4px 0 0; }
    code { word-break: break-all; }
  `,
})
export class MaterialVerComponent implements OnInit {
  private readonly service = inject(Materialservice);
  private readonly sanitizer = inject(DomSanitizer);
  readonly id = input<string>();
  readonly material = signal<MaterialDTO | null>(null);
  readonly cargando = signal(false);
  readonly error = signal('');

  readonly vista = computed<Vista>(() => {
    const url = (this.material()?.urlArchivo ?? '').trim();
    if (!url) return 'ninguno';
    let host = '';
    try { host = new URL(url, location.origin).hostname.toLowerCase(); } catch { return 'ninguno'; }
    if (/(^|\.)example\.(org|com|net)$/.test(host)) return 'ejemplo';
    if (/(^|\.)(youtube\.com|youtu\.be)$/.test(host)) return 'youtube';
    const ruta = url.split(/[?#]/)[0].toLowerCase();
    if (ruta.endsWith('.pdf')) return 'pdf';
    if (/\.(png|jpe?g|gif|webp|svg)$/.test(ruta)) return 'imagen';
    if (/\.(mp4|webm|ogg)$/.test(ruta)) return 'video';
    return 'web';
  });

  readonly seguro = computed<SafeResourceUrl>(() => {
    const url = (this.material()?.urlArchivo ?? '').trim();
    let final = url;
    if (this.vista() === 'youtube') {
      const u = new URL(url);
      const v = u.hostname.includes('youtu.be') ? u.pathname.slice(1) : (u.searchParams.get('v') ?? u.pathname.split('/').pop() ?? '');
      final = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v)}`;
    }
    // Solo http(s): nunca javascript: ni data:
    if (!/^https?:\/\//i.test(final) && !final.startsWith('/')) final = 'about:blank';
    return this.sanitizer.bypassSecurityTrustResourceUrl(final);
  });

  ngOnInit(): void {
    this.cargando.set(true);
    this.service.listId(Number(this.id())).subscribe({
      next: (m) => { this.material.set(m); this.cargando.set(false); },
      error: (e) => { this.error.set(mensajeError(e)); this.cargando.set(false); },
    });
  }
}

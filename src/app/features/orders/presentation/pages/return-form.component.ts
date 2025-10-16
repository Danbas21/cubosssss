// ============================================================================
// RETURN FORM COMPONENT
// ============================================================================
// Descripción breve (ES):
// Formulario para solicitar la devolución (total o parcial) de una orden.
// Permite seleccionar artículos a devolver, elegir motivo, añadir comentario
// y adjuntar hasta 3 evidencias (imágenes) con previsualización.
// 
// Responsabilidad de esta clase:
// - Gestionar el estado de selección de ítems a devolver
// - Validar motivo, selección y adjuntos (tipo/size/cantidad)
// - Emitir el payload completo hacia la capa superior para su tramitación
// - Mostrar feedback visual y animaciones suaves durante la interacción
//
// Dependencias que inyecta:
// - Ninguna (standalone). Usa únicamente CommonModule / FormsModule y Signals.
//
// Notas técnicas (Angular 20 + TS 7):
// - Standalone component con ChangeDetectionStrategy.OnPush
// - Signals para estados locales (selectedIds, reason, files, previews, success)
// - Animación interna fadeSlideIn
// - TailwindCSS para estilos minimalistas y responsive
// ============================================================================

import {
    Component,
    Input,
    Output,
    EventEmitter,
    ChangeDetectionStrategy,
    signal,
    computed,
    OnDestroy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, transition, style, animate } from '@angular/animations';

type ReturnItem = {
    id: string;
    name: string;
    quantity: number;
    imageUrl?: string;
};

const fadeSlideIn = trigger('fadeSlideIn', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(15px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
    ]),
]);

@Component({
    selector: 'app-return-form',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
      <section class="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 font-inter" @fadeSlideIn>
        <h3 class="text-lg font-semibold text-gray-900 mb-3">Solicitar devolución</h3>
        <p class="text-sm text-gray-600 mb-5">
          Selecciona los productos que deseas devolver, el motivo y adjunta evidencias (opcional).
        </p>
  
        <!-- Items to return -->
        <div class="space-y-3 mb-6">
          <h4 class="text-sm font-semibold text-gray-900">Productos del pedido</h4>
  
          <div *ngIf="items()?.length > 0; else noItems" class="space-y-3">
            @for (it of items(); track it.id) {
              <label class="flex items-center gap-3 p-3 border rounded-xl hover:bg-gray-50 transition cursor-pointer">
                <input
                  type="checkbox"
                  class="w-4 h-4 text-black focus:ring-black border-gray-300 rounded"
                  [checked]="isSelected(it.id)"
                  (change)="toggleItem(it.id)"
                />
                <img [src]="it.imageUrl || '/assets/placeholder.png'" class="w-12 h-12 rounded object-cover" alt=""/>
                <div class="flex-1">
                  <p class="text-sm text-gray-900 font-medium">{{ it.name }}</p>
                  <p class="text-xs text-gray-500">Cantidad en orden: {{ it.quantity }}</p>
                </div>
              </label>
            }
          </div>
  
          <ng-template #noItems>
            <div class="text-sm text-gray-500 border rounded-xl p-3">
              No se encontraron productos en esta orden.
            </div>
          </ng-template>
  
          <div class="flex items-center gap-3 text-xs text-gray-600" *ngIf="items()?.length">
            <button type="button" class="underline hover:text-black" (click)="selectAll()">Seleccionar todo</button>
            <span>•</span>
            <button type="button" class="underline hover:text-black" (click)="clearSelection()">Limpiar selección</button>
          </div>
  
          <p *ngIf="selectionError()" class="text-xs text-red-600 mt-1">
            Debes seleccionar al menos un producto para continuar.
          </p>
        </div>
  
        <!-- Reason -->
        <div class="space-y-3 mb-6">
          <h4 class="text-sm font-semibold text-gray-900">Motivo de la devolución</h4>
          <div class="grid sm:grid-cols-2 gap-2">
            @for (r of reasons(); track r) {
              <label class="flex items-center gap-2 text-sm text-gray-800 cursor-pointer p-2 border rounded-xl hover:bg-gray-50">
                <input
                  type="radio"
                  name="reason"
                  class="text-black focus:ring-black border-gray-300"
                  [value]="r"
                  [(ngModel)]="selectedReason"
                />
                {{ r }}
              </label>
            }
          </div>
  
          <textarea
            [(ngModel)]="comment"
            rows="3"
            class="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-black outline-none resize-none"
            placeholder="Describe brevemente el problema (opcional)"></textarea>
  
          <p *ngIf="reasonError()" class="text-xs text-red-600">
            Por favor, selecciona un motivo para la devolución.
          </p>
        </div>
  
        <!-- Evidence upload -->
        <div class="space-y-3 mb-6">
          <h4 class="text-sm font-semibold text-gray-900">Evidencias (opcional)</h4>
          <p class="text-xs text-gray-500">Hasta 3 imágenes • PNG/JPG/WebP • Máx 5 MB c/u</p>
  
          <div class="flex flex-col sm:flex-row gap-3">
            <label
              class="flex items-center justify-center border border-dashed border-gray-300 rounded-xl px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer sm:w-60">
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                multiple
                class="hidden"
                (change)="onFileChange($event)"
              />
              Subir imágenes
            </label>
  
            <div class="flex-1 grid grid-cols-3 gap-2">
              @for (src of previews(); track $index) {
                <div class="relative">
                  <img [src]="src" class="w-full h-20 object-cover rounded-lg border" alt="preview"/>
                  <button
                    type="button"
                    (click)="removeFile($index)"
                    class="absolute top-1 right-1 bg-white/80 backdrop-blur p-1 rounded-full shadow text-gray-700 hover:text-red-600"
                    title="Eliminar">
                    ✕
                  </button>
                </div>
              }
            </div>
          </div>
  
          <p *ngIf="filesError()" class="text-xs text-red-600">
            {{ filesError() }}
          </p>
        </div>
  
        <!-- Actions -->
        <div class="flex justify-end gap-3">
          <button
            type="button"
            (click)="cancel.emit()"
            class="px-5 py-2 border border-gray-300 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">
            Atrás
          </button>
          <button
            type="button"
            (click)="submit()"
            [disabled]="!canSubmit()"
            class="px-6 py-2 bg-black text-white rounded-xl text-sm font-semibold hover:bg-gray-800 transition disabled:opacity-50">
            Enviar solicitud
          </button>
        </div>
  
        <!-- Success -->
        <div *ngIf="success()" class="mt-6 p-4 bg-green-50 border border-green-100 text-green-700 text-sm rounded-xl" @fadeSlideIn>
          ✅ Tu solicitud de devolución ha sido registrada.
        </div>
      </section>
    `,
    animations: [fadeSlideIn],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReturnFormComponent implements OnDestroy {
    // --------- Inputs & Outputs ---------
    @Input({ required: true }) orderId!: string;

    @Input() items = signal<ReturnItem[]>([]);

    @Output() cancel = new EventEmitter<void>();
    @Output() submitted = new EventEmitter<{
        orderId: string;
        items: { id: string; quantity: number }[];
        reason: string;
        comment: string;
        files: File[];
    }>();

    // --------- Local State (Signals) ---------
    readonly reasons = signal<string[]>([
        'Producto defectuoso',
        'No era lo esperado',
        'Talla/color incorrecto',
        'Artículo dañado en envío',
        'Otro motivo',
    ]);

    readonly selectedIds = signal<string[]>([]);
    selectedReason = '';
    comment = '';

    readonly files = signal<File[]>([]);
    readonly previews = signal<string[]>([]);
    readonly filesError = signal<string | null>(null);

    readonly success = signal(false);
    readonly selectionError = signal(false);
    readonly reasonError = signal(false);

    // Validación de submit
    readonly canSubmit = computed(() =>
        this.selectedIds().length > 0 &&
        !!this.selectedReason &&
        !this.filesError()
    );

    // --------- Selection Helpers ---------
    isSelected(id: string): boolean {
        return this.selectedIds().includes(id);
    }

    toggleItem(id: string): void {
        this.selectionError.set(false);
        const set = new Set(this.selectedIds());
        if (set.has(id)) set.delete(id); else set.add(id);
        this.selectedIds.set(Array.from(set));
    }

    selectAll(): void {
        this.selectionError.set(false);
        this.selectedIds.set(this.items().map(i => i.id));
    }

    clearSelection(): void {
        this.selectedIds.set([]);
    }

    // --------- Files handling ---------
    onFileChange(event: Event): void {
        this.filesError.set(null);
        const input = event.target as HTMLInputElement;
        if (!input.files) return;

        const existing = this.files();
        const incoming = Array.from(input.files);

        const merged = [...existing, ...incoming];
        if (merged.length > 3) {
            this.filesError.set('Máximo 3 imágenes.');
            return;
        }

        // Validate types & sizes (<= 5 MB c/u)
        for (const f of incoming) {
            if (!/^image\/(png|jpe?g|webp)$/.test(f.type)) {
                this.filesError.set('Formato no soportado. Usa PNG, JPG o WebP.');
                return;
            }
            if (f.size > 5 * 1024 * 1024) {
                this.filesError.set('Cada imagen debe pesar máximo 5 MB.');
                return;
            }
        }

        this.files.set(merged);

        // Build previews
        const urls = [...this.previews()];
        for (const f of incoming) {
            const url = URL.createObjectURL(f);
            urls.push(url);
        }
        this.previews.set(urls);

        // Reset input
        input.value = '';
    }

    removeFile(index: number): void {
        const fs = [...this.files()];
        const ps = [...this.previews()];
        const [removed] = ps.splice(index, 1);
        if (removed) URL.revokeObjectURL(removed);
        fs.splice(index, 1);
        this.files.set(fs);
        this.previews.set(ps);
        this.filesError.set(null);
    }

    // --------- Submit ---------
    submit(): void {
        if (this.selectedIds().length === 0) {
            this.selectionError.set(true);
            return;
        }
        if (!this.selectedReason) {
            this.reasonError.set(true);
            return;
        }

        const payloadItems = this.items()
            .filter(i => this.selectedIds().includes(i.id))
            .map(i => ({ id: i.id, quantity: i.quantity }));

        this.submitted.emit({
            orderId: this.orderId,
            items: payloadItems,
            reason: this.selectedReason,
            comment: this.comment.trim(),
            files: this.files(),
        });

        this.success.set(true);
        setTimeout(() => this.success.set(false), 3000);

        // Reset basic state (no borramos previews para que el usuario vea éxito)
        this.selectedIds.set([]);
        this.selectedReason = '';
        this.comment = '';
        this.files.set([]);
        this.previews().forEach(u => URL.revokeObjectURL(u));
        this.previews.set([]);
        this.filesError.set(null);
        this.selectionError.set(false);
        this.reasonError.set(false);
    }

    // --------- Cleanup ---------
    ngOnDestroy(): void {
        this.previews().forEach(u => URL.revokeObjectURL(u));
    }
}

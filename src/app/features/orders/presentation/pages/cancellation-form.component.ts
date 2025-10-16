// ============================================================================
// CANCELLATION FORM COMPONENT
// ============================================================================
// Formulario para cancelar un pedido existente.
// Permite seleccionar un motivo, agregar un comentario opcional y confirmar.
// Usa Angular 20 standalone components, Signals, TailwindCSS y animaciones suaves.
// ============================================================================

import { Component, Output, EventEmitter, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, transition, style, animate } from '@angular/animations';

const fadeSlideIn = trigger('fadeSlideIn', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(15px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
    ]),
]);

@Component({
    selector: 'app-cancellation-form',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 font-inter" @fadeSlideIn>
      <h3 class="text-lg font-semibold text-gray-900 mb-3">Cancelar pedido</h3>
      <p class="text-sm text-gray-600 mb-4">
        Indica el motivo por el que deseas cancelar este pedido.
      </p>

      <!-- Motivos -->
      <div class="space-y-3 mb-5">
        @for (reason of reasons(); track reason) {
          <label class="flex items-center gap-2 text-sm text-gray-800 cursor-pointer">
            <input
              type="radio"
              name="reason"
              [value]="reason"
              [(ngModel)]="selectedReason"
              class="text-black focus:ring-black border-gray-300"
            />
            {{ reason }}
          </label>
        }
      </div>

      <!-- Comentario adicional -->
      <div class="mb-5">
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Comentarios adicionales (opcional)
        </label>
        <textarea
          [(ngModel)]="comment"
          name="comment"
          rows="3"
          class="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-black outline-none resize-none"
          placeholder="Escribe un comentario..."
        ></textarea>
      </div>

      <!-- Botones -->
      <div class="flex justify-end gap-3">
        <button
          type="button"
          (click)="cancel.emit()"
          class="px-5 py-2 border border-gray-300 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
        >
          Atrás
        </button>
        <button
          type="button"
          [disabled]="!selectedReason"
          (click)="confirmCancel()"
          class="px-6 py-2 bg-red-500 text-white rounded-xl text-sm font-semibold hover:bg-red-600 transition disabled:opacity-50"
        >
          Confirmar cancelación
        </button>
      </div>

      <!-- Mensaje de confirmación -->
      <div *ngIf="success()" class="mt-6 p-4 bg-green-50 border border-green-100 text-green-700 text-sm rounded-xl" @fadeSlideIn>
        ✅ Pedido cancelado correctamente.
      </div>
    </div>
  `,
    animations: [fadeSlideIn],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CancellationFormComponent {
    @Output() cancel = new EventEmitter<void>();
    @Output() confirmed = new EventEmitter<{ reason: string; comment: string }>();

    /** Motivos disponibles */
    readonly reasons = signal<string[]>([
        'Pedido realizado por error',
        'Encontré un mejor precio',
        'Cambio de dirección o datos',
        'No necesito el producto',
        'Otro motivo',
    ]);

    /** Estado local */
    selectedReason = '';
    comment = '';
    success = signal(false);

    /**
     * Confirma la cancelación
     */
    confirmCancel(): void {
        if (!this.selectedReason) return;

        this.confirmed.emit({
            reason: this.selectedReason,
            comment: this.comment.trim(),
        });

        this.success.set(true);
        setTimeout(() => this.success.set(false), 3000);
    }
}

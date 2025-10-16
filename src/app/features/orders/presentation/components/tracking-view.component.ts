// ============================================================================
// TRACKING VIEW COMPONENT
// ============================================================================
// Muestra la línea de progreso y los checkpoints del envío de una orden.
// Cada punto representa un estado de tracking (Recibido, En tránsito, etc.).
// Usa Angular 20 standalone components, Signals, TailwindCSS y animaciones suaves.
// ============================================================================

import { Component, Input, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';

export interface TrackingCheckpoint {
    label: string;
    timestamp: string;
    completed: boolean;
}

const fadeSlideIn = trigger('fadeSlideIn', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(15px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
    ]),
]);

@Component({
    selector: 'app-tracking-view',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section class="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 font-inter" @fadeSlideIn>
      <h3 class="text-sm font-semibold text-gray-900 mb-4">
        Seguimiento del envío
      </h3>

      <!-- Línea de progreso vertical -->
      <div class="relative pl-8 border-l-2 border-gray-200 space-y-6">
        @for (checkpoint of checkpoints(); track checkpoint.label) {
          <div class="relative flex items-start gap-4">
            <!-- Icono circular -->
            <div
              class="absolute -left-4 flex items-center justify-center w-6 h-6 rounded-full border-2"
              [ngClass]="{
                'bg-green-500 border-green-500': checkpoint.completed,
                'bg-white border-gray-300': !checkpoint.completed
              }"
            >
              <svg
                *ngIf="checkpoint.completed"
                xmlns="http://www.w3.org/2000/svg"
                class="w-3.5 h-3.5 text-white"
                fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <!-- Texto -->
            <div class="flex flex-col">
              <p
                class="text-sm font-medium"
                [class.text-gray-900]="checkpoint.completed"
                [class.text-gray-500]="!checkpoint.completed"
              >
                {{ checkpoint.label }}
              </p>
              <p class="text-xs text-gray-500">
                {{ checkpoint.timestamp }}
              </p>
            </div>
          </div>
        }
      </div>

      <!-- Última actualización -->
      <p class="text-xs text-gray-500 mt-5 text-right">
        Última actualización: {{ lastUpdate() }}
      </p>
    </section>
  `,
    animations: [fadeSlideIn],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrackingViewComponent {
    /**
     * Lista de checkpoints del envío
     */
    @Input() checkpoints: () => TrackingCheckpoint[] = signal<TrackingCheckpoint[]>([
        { label: 'Pedido recibido', timestamp: '2025-10-10 09:15', completed: true },
        { label: 'En tránsito', timestamp: '2025-10-12 14:40', completed: true },
        { label: 'En reparto', timestamp: '2025-10-14 10:25', completed: true },
        { label: 'Entregado', timestamp: '2025-10-15 16:00', completed: false },
    ]);

    /**
     * Última actualización calculada
     */
    lastUpdate = signal('2025-10-14 10:25');
}

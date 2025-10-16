// ============================================================================
// ORDER TRACKING PAGE COMPONENT
// ============================================================================
// Descripción breve (ES):
// Página de seguimiento de un pedido que muestra el timeline de tracking
// usando el componente reutilizable <app-tracking-view>. Ideal para ruta
// /orders/:id/tracking.
//
// Responsabilidad de esta clase:
// - Obtener (o simular) los checkpoints del envío para la orden actual
// - Presentar la información en un layout limpio y mobile-first
// - Ofrecer acciones de navegación (volver al detalle / volver a órdenes)
//
// Dependencias que inyecta:
// - (Opcional) Podría inyectar OrdersFacade si se desea traer datos reales.
//   En este ejemplo se usa estado local con Signals.
// ============================================================================

import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { TrackingViewComponent, TrackingCheckpoint } from '../components/tracking-view.component';

const fadeSlideIn = trigger('fadeSlideIn', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateY(15px)' }),
    animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
  ]),
]);

@Component({
  selector: 'app-order-tracking',
  standalone: true,
  imports: [CommonModule, TrackingViewComponent],
  template: `
    <section class="container mx-auto px-4 py-8 font-inter" @fadeSlideIn>
      <button
        (click)="goBack()"
        class="mb-5 text-sm text-gray-600 hover:text-black transition"
      >
        ← Volver al detalle
      </button>

      <header class="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 mb-6">
        <h1 class="text-xl md:text-2xl font-semibold text-gray-900">
          Seguimiento de la orden #{{ orderNumber() }}
        </h1>
        <p class="text-sm text-gray-500 mt-1">Actualizado: {{ lastUpdate() }}</p>
      </header>

      <!-- Tracking timeline -->
      <app-tracking-view
        [checkpoints]="getCheckpoints"
      ></app-tracking-view>

      <!-- Actions -->
      <div class="flex flex-wrap justify-end gap-3 mt-6">
        <button
          type="button"
          (click)="goOrders()"
          class="px-5 py-2 border border-gray-300 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
        >
          Ver todas mis órdenes
        </button>
      </div>
    </section>
  `,
  animations: [fadeSlideIn],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderTrackingComponent {
  // Identificador/folio de orden (simulado)
  readonly orderNumber = signal<string>('TZN-2025-000187');

  // Checkpoints simulados (podrían venir de OrdersFacade)
  private readonly checkpointsState = signal<TrackingCheckpoint[]>([
    { label: 'Pedido recibido', timestamp: '2025-10-12 09:15', completed: true },
    { label: 'En tránsito', timestamp: '2025-10-13 14:40', completed: true },
    { label: 'En reparto', timestamp: '2025-10-15 10:25', completed: true },
    { label: 'Entregado', timestamp: '—', completed: false },
  ]);

  // Proveedor para <app-tracking-view>
  getCheckpoints = () => this.checkpointsState();

  // Última actualización (simple derivación)
  lastUpdate(): string {
    const last = [...this.checkpointsState()]
      .reverse()
      .find(c => c.completed);
    return last ? last.timestamp : '—';
    // En una implementación real, se usaría un computed() si necesitáramos reactividad
  }

  // Navegación (placeholder de integración con Router)
  goBack(): void {
    console.log('↩️ Volver a /orders/:id');
    // this.router.navigate(['/orders', currentId]);
  }

  goOrders(): void {
    console.log('📦 Ir a /orders');
    // this.router.navigate(['/orders']);
  }
}

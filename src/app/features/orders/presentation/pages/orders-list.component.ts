// ============================================================================
// ORDERS LIST COMPONENT
// ============================================================================
// Muestra la lista de órdenes del usuario en formato de tabla moderna y responsiva.
// Cada fila contiene número de orden, fecha, total, estado y acción.
// Usa Angular 20 standalone components, Signals, TailwindCSS y animaciones suaves.
// ============================================================================

import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { OrderFacade } from '#features/orders/application/order.facade';

const fadeSlideIn = trigger('fadeSlideIn', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(15px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
    ]),
]);

@Component({
    selector: 'app-orders-list',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section class="container mx-auto px-4 py-8 font-inter">
      <h1 class="text-2xl md:text-3xl font-semibold mb-6 text-gray-900">
        Mis órdenes
      </h1>

      <!-- Loading -->
      <!-- <div *ngIf="facade.Loading()" class="flex justify-center py-10">
        <app-loading></app-loading>
      </div> -->

      <!-- Empty state -->
      <div *ngIf=" orders().length === 0" class="text-center py-16 text-gray-500" @fadeSlideIn>
        <p class="text-lg mb-3">Aún no tienes órdenes registradas.</p>
        <button
          class="bg-black text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-gray-800 transition"
          (click)="goShop()"
        >
          Ir a comprar
        </button>
      </div>

      <!-- Orders Table -->
      <div *ngIf="orders().length > 0" class="overflow-x-auto" @fadeSlideIn>
        <table class="min-w-full border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          <thead class="bg-gray-50 text-gray-700 text-sm font-semibold">
            <tr>
              <th class="text-left px-4 py-3"># Orden</th>
              <th class="text-left px-4 py-3">Fecha</th>
              <th class="text-left px-4 py-3">Total</th>
              <th class="text-left px-4 py-3">Estado</th>
              <th class="text-left px-4 py-3"></th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 bg-white text-sm">
            @for (order of orders(); track order.id) {
              <tr class="hover:bg-gray-50 transition">
                <td class="px-4 py-3 font-medium text-gray-900">{{ order.orderNumber }}</td>
                <td class="px-4 py-3 text-gray-600">{{ order.createdAt | date:'shortDate' }}</td>
                <td class="px-4 py-3 text-gray-900 font-semibold">{{ '$8,000.00' }}</td>
                <td class="px-4 py-3">
                  <span
                    class="px-3 py-1 rounded-full text-xs font-semibold"
                    [ngClass]="getStatusClass(order.status)"
                  >
                    {{ order.status }}
                  </span>
                </td>
                <td class="px-4 py-3 text-right">
                  <button
                    (click)="viewDetail(order.id)"
                    class="text-sm font-semibold text-black hover:underline"
                  >
                    Ver detalle
                  </button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </section>
  `,
    animations: [fadeSlideIn],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrdersListComponent {
    readonly facade = inject(OrderFacade);

    /** Signal simulado de órdenes */
    readonly orders = this.facade.orders;

    /**
     * Da formato de precio
     */
    formatPrice(value: number): string {
        return this.facade.formatPrice(value);
    }

    /**
     * Devuelve clases Tailwind según el estado
     */
    getStatusClass(status: string): string {
        switch (status) {
            case 'PENDING':
                return 'bg-yellow-100 text-yellow-700';
            case 'SHIPPED':
                return 'bg-blue-100 text-blue-700';
            case 'DELIVERED':
                return 'bg-green-100 text-green-700';
            case 'CANCELLED':
                return 'bg-red-100 text-red-700';
            default:
                return 'bg-gray-100 text-gray-600';
        }
    }

    /**
     * Navega al detalle de la orden
     */
    viewDetail(orderId: string): void {
        console.log('➡️ Ver detalle de la orden:', orderId);
        // Ejemplo real:
        // this.router.navigate(['/orders', orderId]);
    }

    /**
     * CTA para volver al catálogo
     */
    goShop(): void {
        console.log('➡️ Ir a /products');
        // Ejemplo real:
        // this.router.navigate(['/products']);
    }
}

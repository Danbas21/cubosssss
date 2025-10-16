// ============================================================================
// ORDER REVIEW COMPONENT
// ============================================================================
// Paso final del checkout: muestra resumen de pedido, dirección, método de pago
// y lista de productos antes de confirmar.
// Usa Angular 20 standalone components, Signals, TailwindCSS y animaciones suaves.
// ============================================================================

import { Component, Output, EventEmitter, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { CheckoutFacade } from '#features/checkout/application/checkout.facade';
import { CartFacade } from '#features/cart/application/cart.facade';

const fadeSlideIn = trigger('fadeSlideIn', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(15px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
    ]),
]);

@Component({
    selector: 'app-order-review',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="space-y-6 font-inter" @fadeSlideIn>
      <h3 class="text-gray-900 font-semibold text-lg md:text-xl">Revisión de pedido</h3>

      <!-- Dirección de envío -->
      <div class="bg-white border border-gray-200 rounded-2xl shadow-sm p-4">
        <h4 class="text-gray-900 font-semibold text-sm mb-2">Dirección de envío</h4>
        <p class="text-gray-700 text-sm">Av. Reforma 123, Ciudad de México, CDMX, CP 01000</p>
        <p class="text-gray-500 text-xs">Tel: 55 1234 5678</p>
      </div>

      <!-- Método de pago -->
      <div class="bg-white border border-gray-200 rounded-2xl shadow-sm p-4">
        <h4 class="text-gray-900 font-semibold text-sm mb-2">Método de pago</h4>
        <p class="text-gray-700 text-sm">Tarjeta VISA terminación 1234</p>
      </div>

      <!-- Productos -->
      <div class="bg-white border border-gray-200 rounded-2xl shadow-sm p-4">
        <h4 class="text-gray-900 font-semibold text-sm mb-4">Productos</h4>
        <div class="divide-y divide-gray-100">
          @for (item of cart.items(); track item.id) {
            <div class="flex justify-between items-center py-3">
              <div>
                <p class="text-gray-900 text-sm font-medium">{{ item.name }}</p>
                <p class="text-gray-500 text-xs">x{{ item.quantity }}</p>
              </div>
              <p class="text-gray-900 text-sm font-semibold">{{ format(item.subtotal) }}</p>
            </div>
          }
        </div>
      </div>

      <!-- Totales -->
      <div class="bg-white border border-gray-200 rounded-2xl shadow-sm p-4 space-y-2">
        <div class="flex justify-between text-sm text-gray-600">
          <span>Subtotal</span>
          <span>{{ format(cart.subtotal()) }}</span>
        </div>
        <div class="flex justify-between text-sm text-gray-600">
          <span>IVA (16%)</span>
          <span>{{ format(cart.tax()) }}</span>
        </div>
        <div class="flex justify-between text-sm text-gray-600">
          <span>Envío</span>
          <span>{{ cart.shipping() > 0 ? format(cart.shipping()) : 'Gratis' }}</span>
        </div>
        <hr class="my-2 border-gray-200" />
        <div class="flex justify-between text-base text-gray-900 font-semibold">
          <span>Total</span>
          <span>{{ format(cart.total()) }}</span>
        </div>
      </div>

      <!-- Buttons -->
      <div class="flex justify-between items-center pt-4">
        <button
          (click)="back.emit()"
          class="px-5 py-2 border border-gray-300 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
        >
          Atrás
        </button>

        <button
          (click)="confirm.emit()"
          class="px-6 py-2 bg-black text-white rounded-xl text-sm font-semibold hover:bg-gray-800 transition relative"
        >
          Confirmar pedido
        </button>
      </div>
    </div>
  `,
    animations: [fadeSlideIn],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderReviewComponent {
    private readonly checkoutFacade = inject(CheckoutFacade);
    private readonly cart = inject(CartFacade);

    @Output() confirm = new EventEmitter<void>();
    @Output() back = new EventEmitter<void>();

    /**
     * Formatea precios usando el CartFacade
     */
    format(value: number): string {
        return (this.cart as any).formatPrice(value);
    }
}

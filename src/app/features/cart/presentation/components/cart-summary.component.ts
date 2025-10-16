// ============================================================================
// CART SUMMARY COMPONENT
// ============================================================================
// Muestra el resumen de totales del carrito de compras.
// Incluye subtotal, descuentos, IVA, envío, total final y botón de checkout.
// Usa animaciones suaves y señales para un estilo moderno y responsivo.
// Dependencias: recibe datos del CartFacade a través de inputs.
// ============================================================================

import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';

const fadeSlideIn = trigger('fadeSlideIn', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(10px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
    ]),
]);

@Component({
    selector: 'app-cart-summary',
    standalone: true,
    imports: [CommonModule],

    template: `
    <div
      class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4 font-inter"
      @fadeSlideIn
    >
      <h2 class="text-lg md:text-xl font-semibold text-gray-900 mb-4">
        Resumen de compra
      </h2>

      <!-- Totales -->
      <div class="space-y-2 text-sm md:text-base">
        <div class="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span class="font-medium text-gray-900">{{ summary.subtotal | currency:'MXN':'symbol':'1.2-2' }}</span>
        </div>

        <div *ngIf="summary.totalDiscount > 0" class="flex justify-between text-green-600">
          <span>Descuento</span>
          <span>−{{ summary.totalDiscount | currency:'MXN':'symbol':'1.2-2' }}</span>
        </div>

        <div class="flex justify-between text-gray-600">
          <span>IVA (16%)</span>
          <span>{{ summary.tax | currency:'MXN':'symbol':'1.2-2' }}</span>
        </div>

        <div class="flex justify-between text-gray-600">
          <span>Envío</span>
          <span>{{ summary.shippingCost > 0 ? (summary.shippingCost | currency:'MXN') : 'Gratis' }}</span>
        </div>

        <hr class="my-3 border-gray-200" />

        <div class="flex justify-between text-gray-900 font-semibold text-base md:text-lg">
          <span>Total</span>
          <span>{{ summary.total | currency:'MXN':'symbol':'1.2-2' }}</span>
        </div>
      </div>

      <!-- Free shipping message -->
      <div *ngIf="freeShippingMsg" class="bg-green-50 text-green-700 text-sm p-3 rounded-lg mt-2">
        {{ freeShippingMsg }}
      </div>

      <!-- Checkout button -->
      <button
        (click)="checkout.emit()"
        class="w-full bg-black text-white font-semibold py-3 rounded-xl mt-4 transition-all duration-200 hover:bg-gray-800 focus:ring-2 focus:ring-black focus:ring-offset-1"
      >
        Finalizar compra
      </button>

      <!-- Note -->
      <p class="text-xs text-gray-500 text-center mt-2">
        Los precios incluyen IVA. El total puede variar según el método de envío.
      </p>
    </div>
  `,
    animations: [fadeSlideIn],
    changeDetection: ChangeDetectionStrategy.OnPush,
})

export interface CartSummary {
    subtotal: number;
    totalDiscount: number;
    tax: number;
    shippingCost: number;
    total: number;
    // Campos adicionales opcionales
    itemsCount?: number;
    itemsText?: string;
    hasCoupon?: boolean;
    hasDiscount?: boolean;
    freeShipping?: boolean;
}
export class CartSummaryComponent {
    /**
     * Datos del resumen
     */
    @Input({ required: true }) summary!: {
        subtotal: number;
        totalDiscount: number;
        tax: number;
        shippingCost: number;
        total: number;
        itemsCount?: number;
        itemsText?: string;
        hasCoupon?: boolean;
        hasDiscount?: boolean;
        freeShipping?: boolean;
    };

    /**
     * Mensaje de envío gratis
     */
    @Input() freeShippingMsg: string | null = null;

    /**
     * Indica si el usuario ya califica para envío gratis
     */
    @Input() qualifiesForFreeShipping = false;

    /**
     * Evento para iniciar el checkout
     */
    @Output() checkout = new EventEmitter<void>();
}

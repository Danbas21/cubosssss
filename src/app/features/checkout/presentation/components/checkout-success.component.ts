// ============================================================================
// CHECKOUT SUCCESS COMPONENT
// ============================================================================
// Pantalla final de confirmación de pedido exitoso.
// Muestra un mensaje visual con ícono, texto y CTA para volver al inicio.
// Usa Angular 20 standalone components, Signals, TailwindCSS y animaciones suaves.
// ============================================================================

import { Component, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';

const fadeSlideIn = trigger('fadeSlideIn', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px) scale(0.95)' }),
        animate('600ms cubic-bezier(0.16, 1, 0.3, 1)', style({ opacity: 1, transform: 'translateY(0) scale(1)' })),
    ]),
]);

@Component({
    selector: 'app-checkout-success',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section
      class="flex flex-col items-center justify-center text-center font-inter min-h-[70vh] px-4 py-16"
      @fadeSlideIn
    >
      <!-- Icono de éxito -->
      <div
        class="w-20 h-20 flex items-center justify-center bg-green-100 text-green-600 rounded-full mb-6"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <!-- Mensaje principal -->
      <h1 class="text-2xl md:text-3xl font-semibold text-gray-900 mb-3">
        ¡Pedido realizado con éxito!
      </h1>
      <p class="text-gray-600 text-sm md:text-base max-w-md mb-8">
        Gracias por tu compra. Hemos recibido tu pedido y lo procesaremos en breve.
        Puedes revisar el estado desde la sección <strong>“Mis Órdenes”</strong>.
      </p>

      <!-- Botones -->
      <div class="flex flex-col sm:flex-row gap-3">
        <button
          (click)="goHome.emit()"
          class="px-6 py-3 bg-black text-white rounded-xl text-sm font-semibold hover:bg-gray-800 transition-all duration-200"
        >
          Volver al inicio
        </button>
        <button
          (click)="goOrders.emit()"
          class="px-6 py-3 border border-gray-300 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-all duration-200"
        >
          Ver mis órdenes
        </button>
      </div>
    </section>
  `,
    animations: [fadeSlideIn],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckoutSuccessComponent {
    /** CTA para volver al home */
    @Output() goHome = new EventEmitter<void>();

    /** CTA para ir al historial de órdenes */
    @Output() goOrders = new EventEmitter<void>();
}

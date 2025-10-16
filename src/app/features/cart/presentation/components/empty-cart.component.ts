// ============================================================================
// EMPTY CART COMPONENT
// ============================================================================
// Representa el estado vacío del carrito de compras.
// Muestra un mensaje ilustrativo y un botón para volver al catálogo.
// Usa animaciones suaves y TailwindCSS para un diseño limpio y moderno.
// ============================================================================

import { Component, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';

const fadeSlideIn = trigger('fadeSlideIn', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('500ms cubic-bezier(0.16, 1, 0.3, 1)', style({ opacity: 1, transform: 'translateY(0)' })),
    ]),
]);

@Component({
    selector: 'app-empty-cart',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div
      class="flex flex-col items-center justify-center py-20 px-4 text-center font-inter text-gray-700"
      @fadeSlideIn
    >
      <!-- Icon -->
      <div
        class="w-24 h-24 flex items-center justify-center bg-gray-100 rounded-full mb-6 text-gray-500"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.293 1.293a1 1 0 00.707 1.707H19m-3 4a1 1 0 100-2 1 1 0 000 2zm-8 0a1 1 0 100-2 1 1 0 000 2z" />
        </svg>
      </div>

      <!-- Message -->
      <h2 class="text-2xl md:text-3xl font-semibold text-gray-900 mb-2">
        Tu carrito está vacío
      </h2>
      <p class="text-gray-500 text-sm md:text-base max-w-md mb-8">
        Aún no has agregado productos. Descubre nuestras categorías y encuentra algo que te encante.
      </p>

      <!-- CTA button -->
      <button
        (click)="explore.emit()"
        class="bg-black text-white px-6 py-3 rounded-xl font-semibold text-sm md:text-base hover:bg-gray-800 transition-all duration-200 focus:ring-2 focus:ring-black focus:ring-offset-1"
      >
        Explorar productos
      </button>
    </div>
  `,
    animations: [fadeSlideIn],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmptyCartComponent {
    /**
     * Evento para redirigir al catálogo
     */
    @Output() explore = new EventEmitter<void>();
}

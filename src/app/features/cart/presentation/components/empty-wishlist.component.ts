// ============================================================================
// EMPTY WISHLIST COMPONENT
// ============================================================================
// Representa el estado vacío de la lista de deseos (wishlist).
// Muestra un mensaje positivo y un botón para explorar productos.
// Usa animaciones suaves y TailwindCSS para consistencia visual con el carrito.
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
    selector: 'app-empty-wishlist',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div
      class="flex flex-col items-center justify-center py-20 px-4 text-center font-inter text-gray-700"
      @fadeSlideIn
    >
      <!-- Icon -->
      <div
        class="w-24 h-24 flex items-center justify-center bg-pink-50 rounded-full mb-6 text-pink-400"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
            d="M21 8.25c0-2.485-2.015-4.5-4.5-4.5-1.74 0-3.243 1.002-4 2.482A4.493 4.493 0 008.5 3.75C6.015 3.75 4 5.765 4 8.25c0 7.22 8 11.25 8 11.25s8-4.03 8-11.25z" />
        </svg>
      </div>

      <!-- Message -->
      <h2 class="text-2xl md:text-3xl font-semibold text-gray-900 mb-2">
        Tu lista de deseos está vacía
      </h2>
      <p class="text-gray-500 text-sm md:text-base max-w-md mb-8">
        Guarda tus productos favoritos y no los pierdas de vista. ¡Encuentra algo que te encante!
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
export class EmptyWishlistComponent {
    /**
     * Evento para redirigir al catálogo
     */
    @Output() explore = new EventEmitter<void>();
}

// ============================================================================
// WISHLIST CARD COMPONENT
// ============================================================================
// Tarjeta individual de producto dentro de la lista de deseos (wishlist).
// Muestra la imagen, nombre, precio y botones para mover al carrito o eliminar.
// Usa Angular 20 standalone components, Signals, TailwindCSS y animaciones suaves.
// ============================================================================

import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { WishlistFacade } from '#features/wishlist/application/wishlist.facade';
import { WishlistItem } from '#app/features/wishlist/domain/models/wishlist-item.model';

const fadeSlideIn = trigger('fadeSlideIn', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(15px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
    ]),
    transition(':leave', [
        animate('250ms ease-in', style({ opacity: 0, transform: 'translateY(-10px)' })),
    ]),
]);

@Component({
    selector: 'app-wishlist-card',
    standalone: true,
    imports: [CommonModule],
    template: `
    <article
      class="group bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden relative"
      @fadeSlideIn
    >
      <!-- Product image -->
      <div class="relative w-full h-56 overflow-hidden">
        <img
          [src]="item.variantSnapshot?.image"
          [alt]="item.productSnapshot.name"
          class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        <!-- Remove button -->
        <button
          (click)="remove.emit()"
          class="absolute top-3 right-3 bg-white/80 backdrop-blur-sm rounded-full p-2 text-gray-600 hover:text-red-500 transition-colors"
          title="Eliminar de la lista"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
              d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Info -->
      <div class="p-4 space-y-2">
        <h3 class="text-gray-900 font-medium text-sm md:text-base line-clamp-2">
          {{ item.productSnapshot.name }}
        </h3>
        <p class="text-gray-500 text-xs">{{ item.productSnapshot.name }}</p>

        <p class="text-lg font-semibold text-gray-900">
          {{ format(item.variantSnapshot?.price) }}
        </p>
      </div>

      <!-- Actions -->
      <div class="flex justify-between items-center px-4 pb-4 pt-2">
        <button
          (click)="moveToCart.emit()"
          class="flex-1 bg-black text-white text-sm font-semibold py-2 rounded-xl mr-2 hover:bg-gray-800 transition-all duration-200"
        >
          Mover al carrito
        </button>
        <button
          (click)="remove.emit()"
          class="text-gray-600 text-sm font-medium hover:text-red-500 transition-all duration-200"
        >
          Eliminar
        </button>
      </div>
    </article>
  `,
    styles: [`
    :host {
      display: block;
    }
  `],
    animations: [fadeSlideIn],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WishlistCardComponent {
    private readonly facade = inject(WishlistFacade);

    /**
     * Item de la lista de deseos
     */
    @Input({ required: true }) item!: WishlistItem;

    /**
     * Evento para mover el producto al carrito
     */
    @Output() moveToCart = new EventEmitter<void>();

    /**
     * Evento para eliminar el producto de la wishlist
     */
    @Output() remove = new EventEmitter<void>();

    /**
     * Formatea precios con el dominio
     */
    format(value: number): string {
        return this.facade.formatPrice(value);
    }
}

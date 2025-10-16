// ============================================================================
// CART ITEM COMPONENT
// ============================================================================
// Representa un producto dentro del carrito.
// Muestra imagen, nombre, precio, controles de cantidad y subtotal.
// Usa Signals para reactividad y animaciones suaves.
// Dependencias: CartFacade (para formatear precios y eventos del carrito)
// ============================================================================

import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { CartItem } from '#features/cart/domain/models/cart-item.model';
import { CartFacade } from '#features/cart/application/cart.facade';

const fadeSlideIn = trigger('fadeSlideIn', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateY(10px)' }),
    animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
  ]),
  transition(':leave', [
    animate('250ms ease-in', style({ opacity: 0, transform: 'translateY(-10px)' })),
  ]),
]);

@Component({
  selector: 'app-cart-item',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article
      class="flex items-start gap-4 bg-white rounded-2xl shadow-sm p-4 border border-gray-100 hover:shadow-md transition-all duration-200"
      @fadeSlideIn
    >
      <!-- Product image -->
      <div class="w-24 h-24 flex-shrink-0">
        <img
          [src]="item.variantSnapshot.image"
          [alt]="item.productSnapshot.name"
          class="w-full h-full object-cover rounded-xl"
        />
      </div>

      <!-- Product details -->
      <div class="flex-1 space-y-1">
        <h3 class="text-gray-900 font-medium text-sm md:text-base line-clamp-2">
          {{ item.productSnapshot.name }}
        </h3>
        <p class="text-gray-500 text-xs">
          {{ item.variantSnapshot.price }}
        </p>

        <!-- Quantity controls -->
        <div class="flex items-center gap-2 mt-2">
          <button
            (click)="decrement.emit()"
            class="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 transition">
            −
          </button>

          <span class="w-8 text-center text-gray-900 font-medium">{{ item.quantity }}</span>

          <button
            (click)="increment.emit()"
            class="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 transition">
            +
          </button>
        </div>
      </div>

      <!-- Price and actions -->
      <div class="flex flex-col items-end justify-between h-full ml-auto">
        <p class="text-gray-900 font-semibold text-sm md:text-base">
          {{ format(item.unitPrice) }}
        </p>

        <p class="text-gray-500 text-xs md:text-sm">
          Subtotal: <span class="font-medium text-gray-900">{{ format(item.subtotal) }}</span>
        </p>

        <button
          (click)="remove.emit()"
          class="text-xs text-red-500 hover:text-red-600 mt-1 transition-colors"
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
export class CartItemComponent {
  private readonly facade = inject(CartFacade);

  @Input({ required: true }) item!: CartItem;
  @Output() remove = new EventEmitter<void>();
  @Output() increment = new EventEmitter<void>();
  @Output() decrement = new EventEmitter<void>();

  /**
   * Formatea precios usando el dominio
   */
  format(value: number): string {
    return this.facade.formatPrice(value);
  }
}

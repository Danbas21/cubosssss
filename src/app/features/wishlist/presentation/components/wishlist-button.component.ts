// ============================================================================
// WISHLIST BUTTON COMPONENT
// ============================================================================
// Botón de corazón (toggle) para agregar o quitar productos de la lista de deseos.
// Usa Signals y TailwindCSS para mostrar estados activos/inactivos con animaciones suaves.
// Integrado con WishlistFacade para reflejar el estado actual del producto.
// ============================================================================

import { Component, Input, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { WishlistFacade } from '#features/wishlist/application/wishlist.facade';

const heartPulse = trigger('heartPulse', [
    transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.7)' }),
        animate('250ms ease-out', style({ opacity: 1, transform: 'scale(1)' })),
    ]),
    transition(':leave', [
        animate('200ms ease-in', style({ opacity: 0, transform: 'scale(0.7)' })),
    ]),
]);

@Component({
    selector: 'app-wishlist-button',
    standalone: true,
    imports: [CommonModule],
    template: `
    <button
      (click)="toggleWishlist()"
      class="flex items-center justify-center rounded-full p-2 transition-all duration-300"
      [class.text-pink-500]="isInWishlist"
      [class.text-gray-400]="!isInWishlist"
      [class.hover:text-pink-600]="!isInWishlist"
      [class.hover:scale-110]="true"
      [@heartPulse]
      title="Agregar o quitar de favoritos"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        [attr.fill]="isInWishlist ? 'currentColor' : 'none'"
        viewBox="0 0 24 24"
        stroke="currentColor"
        class="w-6 h-6 transition-all duration-300"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="1.7"
          d="M21 8.25c0-2.485-2.015-4.5-4.5-4.5-1.74 0-3.243 1.002-4 2.482A4.493 4.493 0 008.5 3.75C6.015 3.75 4 5.765 4 8.25c0 7.22 8 11.25 8 11.25s8-4.03 8-11.25z"
        />
      </svg>
    </button>
  `,
    animations: [heartPulse],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WishlistButtonComponent {
    private readonly facade = inject(WishlistFacade);

    /**
     * Identificador del producto
     */
    @Input({ required: true }) productId!: string;

    /**
     * Identificador de variante (opcional)
     */
    @Input() variantId: string | null = null;

    /**
     * Estado reactivo del producto en wishlist
     */
    readonly isInWishlist = computed(() =>
        this.facade.isInWishlist(this.productId,)
    );

    /**
     * Alterna el estado del producto en la wishlist
     */
    toggleWishlist(): void {
        if (this.isInWishlist) {
            this.facade.removeItem(this.productId);
        } else {
            this.facade.addItem(this.productId, this.variantId);
        }
    }
}

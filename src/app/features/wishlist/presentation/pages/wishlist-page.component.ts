// ============================================================================
// WISHLIST PAGE COMPONENT
// ============================================================================
// Página principal de la lista de deseos del usuario.
// Muestra productos en un grid visual de 3 columnas con animaciones suaves.
// Si la lista está vacía, se muestra el componente EmptyWishlistComponent.
// Usa Angular 20 standalone components + Signals + TailwindCSS.
// ============================================================================

import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { WishlistFacade } from '@/app/features/wishlist/application/wishlist.facade';
import { WishlistCardComponent } from '../wishlist-card/wishlist-card.component';
import { EmptyWishlistComponent } from '../empty-wishlist/empty-wishlist.component';

const fadeSlideIn = trigger('fadeSlideIn', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(15px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
    ]),
]);

@Component({
    selector: 'app-wishlist-page',
    standalone: true,
    imports: [CommonModule, WishlistCardComponent, EmptyWishlistComponent],
    template: `
    <section class="container mx-auto px-4 py-8 font-inter">
      <h1 class="text-2xl md:text-3xl font-semibold mb-6 text-gray-900">
        Tu lista de deseos
      </h1>

      <!-- Loading -->
      <div *ngIf="facade.isLoading()" class="flex justify-center py-10">
        <app-loading></app-loading>
      </div>

      <!-- Empty state -->
      <app-empty-wishlist
        *ngIf="!facade.isLoading() && facade.isEmpty()"
        (explore)="onExplore()"
        @fadeSlideIn
      ></app-empty-wishlist>

      <!-- Grid of wishlist items -->
      <div
        *ngIf="!facade.isLoading() && !facade.isEmpty()"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        @fadeSlideIn
      >
        @for (item of facade.items(); track item.id) {
          <app-wishlist-card
            [item]="item"
            (remove)="facade.removeItem(item.id)"
            (moveToCart)="onMoveToCart(item.id)"
          ></app-wishlist-card>
        }
      </div>
    </section>
  `,
    styles: [`
    :host {
      display: block;
      background-color: #fafafa;
      min-height: calc(100vh - 100px);
    }
  `],
    animations: [fadeSlideIn],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WishlistPageComponent {
    readonly facade = inject(WishlistFacade);

    /**
     * Redirige al catálogo de productos
     */
    onExplore(): void {
        console.log('→ Redirigir a /products');
        // Ejemplo real:
        // this.router.navigate(['/products']);
    }

    /**
     * Mueve un producto al carrito
     */
    onMoveToCart(itemId: string): void {
        console.log('→ Mover producto al carrito:', itemId);
        // En un flujo real podríamos:
        // this.facade.moveItemToCart(itemId);
    }
}
